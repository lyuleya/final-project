import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

const PRIMARY_COLOR = '#824880';
const TOKEN_EXPIRY_MINUTES = 30;

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: env.email.user,
    pass: env.email.appPassword,
  },
});

export async function sendPasswordResetEmail(
  toEmail: string,
  resetLink: string,
): Promise<void> {
  const year = new Date().getFullYear();

  await transporter.sendMail({
    from: env.email.from,
    to: toEmail,
    subject: 'Скидання пароля — LUMI dance academy',

    html: `
<!DOCTYPE html>
<html lang="uk">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f5f5f5;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;padding:40px 0;">
  <tr>
    <td align="center">
      <table width="560" cellpadding="0" cellspacing="0"
             style="background:#ffffff;border-radius:16px;overflow:hidden;max-width:560px;width:100%;">

        <!-- Header -->
        <tr>
          <td style="background:${PRIMARY_COLOR};padding:28px 40px;">
            <p style="margin:0;font-family:'Helvetica Neue',Arial,sans-serif;
                      font-size:20px;font-weight:700;color:#ffffff;letter-spacing:0.02em;">
              LUMI dance academy
            </p>
          </td>
        </tr>

        <!-- Body -->
        <tr>
          <td style="padding:40px;">
            <h2 style="margin:0 0 20px;font-family:'Helvetica Neue',Arial,sans-serif;
                       font-size:22px;font-weight:700;color:#1a1a1a;">
              Скидання пароля
            </h2>

            <p style="margin:0 0 14px;font-family:'Helvetica Neue',Arial,sans-serif;
                      font-size:15px;line-height:1.65;color:#444444;">
              Ми отримали запит на скидання пароля для вашого акаунту в LUMI dance academy.
            </p>

            <p style="margin:0 0 28px;font-family:'Helvetica Neue',Arial,sans-serif;
                      font-size:15px;line-height:1.65;color:#444444;">
              Натисніть кнопку нижче, щоб встановити новий пароль.
              Посилання дійсне протягом <strong>${TOKEN_EXPIRY_MINUTES} хвилин</strong>.
            </p>

            <!-- Button -->
            <a href="${resetLink}"
               style="display:inline-block;padding:14px 32px;
                      background:${PRIMARY_COLOR};color:#ffffff;
                      text-decoration:none;border-radius:999px;
                      font-family:'Helvetica Neue',Arial,sans-serif;
                      font-size:15px;font-weight:600;">
              Скинути пароль
            </a>

            <!-- Divider -->
            <div style="margin-top:36px;padding-top:24px;border-top:1px solid #eeeeee;">
              <p style="margin:0 0 10px;font-family:'Helvetica Neue',Arial,sans-serif;
                        font-size:13px;line-height:1.6;color:#999999;">
                Якщо ви не запитували скидання пароля — просто проігноруйте цей лист.
                Ваш пароль залишиться без змін.
              </p>
              <p style="margin:0;font-family:'Helvetica Neue',Arial,sans-serif;
                        font-size:13px;line-height:1.6;color:#999999;">
                Якщо кнопка не працює, скопіюйте посилання у браузер:<br>
                <a href="${resetLink}"
                   style="color:${PRIMARY_COLOR};word-break:break-all;">
                  ${resetLink}
                </a>
              </p>
            </div>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="padding:20px 40px;background:#faf4fa;text-align:center;
                     border-top:1px solid #f0e8f0;">
            <p style="margin:0;font-family:'Helvetica Neue',Arial,sans-serif;
                      font-size:12px;color:#bbbbbb;">
              © ${year} LUMI dance academy. Усі права захищені.
            </p>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>

</body>
</html>
`,
  });
}