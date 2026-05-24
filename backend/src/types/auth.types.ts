export type SupportedLanguage = 'uk' | 'en';

export type RegisterUserDto = {
  email: string;
  password: string;
  nickname: string;
  name: string;
  preferred_language?: SupportedLanguage;
};

export type LoginUserDto = {
  email: string;
  password: string;
};

export type PublicUser = {
  id: number;
  email: string;
  nickname: string;
  name: string;
  preferred_language: SupportedLanguage;
  created_at: Date;
  updated_at: Date;
};

export type AuthResult = {
  user: PublicUser;
  token: string;
};