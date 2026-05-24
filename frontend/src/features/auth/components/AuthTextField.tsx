import { TextField } from '@mui/material';

type AuthTextFieldProps = {
  label?: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'password';
  autoComplete?: string;
  required?: boolean;
  inputMode?: 'text' | 'email';
};

export function AuthTextField({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  autoComplete,
  required = false,
  inputMode = 'text',
}: AuthTextFieldProps) {
  return (
    <TextField
      fullWidth
      label={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      type={type}
      inputMode={inputMode}
      autoComplete={autoComplete}
      required={required}
      placeholder={placeholder}
      autoFocus={false}
      variant="outlined"
      sx={{
        '& .MuiOutlinedInput-root': {
          minHeight: 58,
          borderRadius: '12px',
          bgcolor: 'background.paper',

          '& fieldset': {
            borderColor: 'divider',
          },

          '&:hover fieldset': {
            borderColor: 'divider',
          },

          '&.Mui-focused fieldset': {
            borderColor: 'divider',
            borderWidth: 1,
          },
        },

        '& .MuiOutlinedInput-input': {
          px: 2.5,
        },

        '& input': {
          caretColor: '#E94B6F',
        },

        '& input:-webkit-autofill': {
          WebkitBoxShadow: '0 0 0 100px #FFFFFF inset',
          WebkitTextFillColor: '#1A1A1A',
          caretColor: '#E94B6F',
        },

        '& input:-webkit-autofill:hover': {
          WebkitBoxShadow: '0 0 0 100px #FFFFFF inset',
          WebkitTextFillColor: '#1A1A1A',
        },

        '& input:-webkit-autofill:focus': {
          WebkitBoxShadow: '0 0 0 100px #FFFFFF inset',
          WebkitTextFillColor: '#1A1A1A',
        },
      }}
    />
  );
}