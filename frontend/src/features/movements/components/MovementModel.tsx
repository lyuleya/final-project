import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { GLTF } from 'three/addons/loaders/GLTFLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import RotateRightRoundedIcon from '@mui/icons-material/RotateRightRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { CARD_BORDER_RADIUS } from '../../../shared/theme/app-theme';

interface MovementModelProps {
  modelUrl: string;
  fallbackModelUrl: string;
  hasAnimatedModel: boolean;
  animationInProgressLabel: string;
  playLabel: string;
  pauseLabel: string;
  rotateLabel: string;
  resetLabel: string;
}

const MODEL_HEIGHT = {
  xs: 360,
  sm: 440,
  md: 500,
  lg: 560,
};

const MODEL_PIXEL_RATIO_LIMIT = 2;
const AUTO_ROTATE_SPEED = 0.008;


export function MovementModel({
  modelUrl,
  fallbackModelUrl,
  hasAnimatedModel,
  animationInProgressLabel,
  playLabel,
  pauseLabel,
  rotateLabel,
  resetLabel,
}: MovementModelProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const clockRef = useRef(new THREE.Clock());
  const frameRef = useRef<number>(0);
  const actionsRef = useRef<THREE.AnimationAction[]>([]);
  const modelRef = useRef<THREE.Object3D | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const pivotRef = useRef<THREE.Group | null>(null);
  const initialCameraRef = useRef<{
    position: THREE.Vector3;
    target: THREE.Vector3;
  } | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [activeUrl, setActiveUrl] = useState(modelUrl);
  const [isUsingFallback, setIsUsingFallback] = useState(false);

  const autoRotateRef = useRef(false);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8f4f8);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, MODEL_PIXEL_RATIO_LIMIT),
    );
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;

    mount.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / mount.clientHeight,
      0.01,
      1000,
    );

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 1;
    controls.maxDistance = 20;
    controls.update();
    controlsRef.current = controls;

    const ambient = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(3, 8, 5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.6);
    fillLight.position.set(-3, 4, -3);
    scene.add(fillLight);

    const bottomLight = new THREE.DirectionalLight(0xf3eaf3, 0.5);
    bottomLight.position.set(0, -5, 3);
    scene.add(bottomLight);

    const loader = new GLTFLoader();
    loader.load(
      activeUrl,
      (gltf: GLTF) => {
        const model = gltf.scene;

        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            const materials = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];

            materials.forEach((mat) => {
              mat.side = THREE.FrontSide;
              mat.depthWrite = true;
              mat.depthTest = true;
              mat.needsUpdate = true;
            });
          }
        });

        const initialBox = new THREE.Box3().setFromObject(model);
        const initialSize = initialBox.getSize(new THREE.Vector3());

        const targetHeight = 2.4;
        const scale = targetHeight / initialSize.y;

        model.scale.setScalar(scale);
        model.position.set(0, 0, 0);

        const pivot = new THREE.Group();
        pivot.add(model);
        scene.add(pivot);

        const scaledBox = new THREE.Box3().setFromObject(pivot);
        const scaledCenter = scaledBox.getCenter(new THREE.Vector3());

        model.position.x = -scaledCenter.x;
        model.position.z = -scaledCenter.z;
        model.position.y = -scaledBox.min.y;

        modelRef.current = model;
        pivotRef.current = pivot;

        const fovRad = THREE.MathUtils.degToRad(camera.fov);
        const distance = (targetHeight / 2 / Math.tan(fovRad / 2)) * 1.7;
        const targetY = targetHeight * 0.5;

        camera.position.set(0, targetY, distance);
        controls.target.set(0, targetY, 0);
        controls.minDistance = distance * 0.45;
        controls.maxDistance = distance * 3;
        controls.update();

        initialCameraRef.current = {
          position: camera.position.clone(),
          target: controls.target.clone(),
        };

        if (gltf.animations.length > 0) {
          const mixer = new THREE.AnimationMixer(model);
          mixerRef.current = mixer;

          const clips = gltf.animations;
          const plaskClip =
            clips.find((c) => !c.name.toLowerCase().includes('mixamo.com')) ??
            clips[clips.length - 1];

          const filteredTracks = plaskClip.tracks.filter((track) => {
            const nameLower = track.name.toLowerCase();
            const isRootBone =
              nameLower.includes('hips') ||
              nameLower.includes('__root__') ||
              (nameLower.includes('root') && !nameLower.includes('forearm'));
            const isPositionTrack = nameLower.endsWith('.position');
            return !(isRootBone && isPositionTrack);
          });

          const cleanClip = new THREE.AnimationClip(
            plaskClip.name,
            plaskClip.duration,
            filteredTracks,
          );

          const action = mixer.clipAction(cleanClip);
          action.setLoop(THREE.LoopRepeat, Infinity);
          action.play();
          action.paused = true;
          actionsRef.current = [action];
        }

        setIsLoading(false);
      },
      undefined,
      () => {
        if (activeUrl !== fallbackModelUrl) {
          setActiveUrl(fallbackModelUrl);
          setIsUsingFallback(true);
        } else {
          setIsLoading(false);
        }
      },
    );

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      const delta = clockRef.current.getDelta();
      mixerRef.current?.update(delta);

      if (modelRef.current) {
        modelRef.current.position.y = 0;
      }

      if (autoRotateRef.current && pivotRef.current) {
        pivotRef.current.rotation.y += AUTO_ROTATE_SPEED;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const updateRendererSize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;

      if (width === 0 || height === 0) {
        return;
      }

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(updateRendererSize);
    resizeObserver.observe(mount);

    return () => {
      cancelAnimationFrame(frameRef.current);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      actionsRef.current = [];
      mixerRef.current = null;
      modelRef.current = null;
      pivotRef.current = null;
      controlsRef.current = null;
      initialCameraRef.current = null;
    };
  }, [activeUrl, fallbackModelUrl]);

  const togglePlay = () => {
    const next = !isPlaying;
    actionsRef.current.forEach((action) => {
      action.paused = !next;
    });
    setIsPlaying(next);
  };

  const handleReset = () => {
    if (!initialCameraRef.current || !controlsRef.current) return;

    controlsRef.current.target.copy(initialCameraRef.current.target);
    controlsRef.current.object.position.copy(initialCameraRef.current.position);
    controlsRef.current.update();

    if (pivotRef.current) {
      pivotRef.current.rotation.y = 0;
    }

    setAutoRotate(false);

    actionsRef.current.forEach((action) => {
      action.reset();
      action.play();
      action.paused = !isPlayingRef.current;
    });
  };

  const shouldShowAnimationInProgressBadge = !hasAnimatedModel || isUsingFallback;

  return (
    <Box sx={{ position: 'relative' }}>
      <Box
        sx={{
          position: 'relative',
          borderRadius: CARD_BORDER_RADIUS.md,
          overflow: 'hidden',
          bgcolor: 'primary.light',
          width: '100%',
          height: MODEL_HEIGHT,
          minHeight: 320,
        }}
      >
        <Box ref={mountRef} sx={{ width: '100%', height: '100%' }} />

        {!isLoading ? (
          <Box
            sx={{
              position: 'absolute',
              bottom: { xs: 12, sm: 16 },
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              flexWrap: 'nowrap',
              gap: { xs: 0.5, sm: 1 },
              maxWidth: 'calc(100% - 24px)',
              bgcolor: 'rgba(255,255,255,0.88)',
              backdropFilter: 'blur(8px)',
              borderRadius: '999px',
              px: { xs: 1, sm: 2 },
              py: { xs: 0.75, sm: 1 },
              boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
              '& .MuiIconButton-root': {
                width: { xs: 36, sm: 40 },
                height: { xs: 36, sm: 40 },
              },
            }}
          >
            {hasAnimatedModel && !isUsingFallback ? (
              <Tooltip title={isPlaying ? pauseLabel : playLabel}>
                <IconButton onClick={togglePlay} sx={{ color: 'primary.main' }}>
                  {isPlaying ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
                </IconButton>
              </Tooltip>
            ) : null}

            <Tooltip title={rotateLabel}>
              <IconButton
                onClick={() => setAutoRotate((prev) => !prev)}
                sx={{
                  color: autoRotate ? 'primary.main' : 'text.disabled',
                  transition: 'color 0.2s ease',
                }}
              >
                <RotateRightRoundedIcon />
              </IconButton>
            </Tooltip>

            <Tooltip title={resetLabel}>
              <IconButton onClick={handleReset} sx={{ color: 'text.secondary' }}>
                <RefreshRoundedIcon />
              </IconButton>
            </Tooltip>
          </Box>
        ) : null}
      </Box>

      {shouldShowAnimationInProgressBadge && !isLoading ? (
        <Box
          sx={{
            position: 'absolute',
            top: { xs: 10, sm: 12 },
            left: { xs: 10, sm: 12 },
            right: { xs: 10, sm: 'auto' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: { xs: 'center', sm: 'flex-start' },
            gap: 1,
            px: { xs: 1.5, sm: 2 },
            py: 1,
            borderRadius: '999px',
            bgcolor: 'rgba(255,255,255,0.88)',
            backdropFilter: 'blur(8px)',
            border: '1px solid',
            borderColor: 'primary.main',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            maxWidth: { xs: 'calc(100% - 20px)', sm: 'max-content' },
            '@keyframes sparkle': {
              '0%, 100%': { opacity: 1, transform: 'scale(1) rotate(0deg)' },
              '50%': { opacity: 0.75, transform: 'scale(1.15) rotate(15deg)' },
            },
          }}
        >
          <AutoAwesomeRoundedIcon
            sx={{
              fontSize: '1rem',
              color: 'primary.main',
              animation: 'sparkle 2s ease-in-out infinite',
            }}
          />
          <Typography
            variant="caption"
            sx={{
              color: 'primary.main',
              fontWeight: 600,
              whiteSpace: { xs: 'normal', sm: 'nowrap' },
              textAlign: { xs: 'center', sm: 'left' },
            }}
          >
            {animationInProgressLabel}
          </Typography>
        </Box>
      ) : null}
    </Box>
  );
}