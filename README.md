# Week 3 Day 1 Homework · Facebook Login

Open this folder in VS Code. Run `npm ci` and `npm start`, then open `https://localhost:3000/`. Vite uses a development HTTPS certificate. For live testing, use a locally trusted certificate or an approved HTTPS test origin.

## Enable live Facebook sign-in

1. In the Meta developer dashboard, configure a Facebook Login app for a website. Authorize the HTTPS origin you use and sign in with an account permitted to test the app.
2. Copy `.env.example` to `.env`, then enter the Facebook App ID and use an API version supported by that app. Restart Vite after editing the file. The App ID is public configuration. Keep the app secret out of this React project.
3. Select **Continue with Facebook**. A successful SDK response switches the view to Home and shows the profile name and picture. The standard site form is a placeholder for this exercise. **Back to login** clears the local profile view.

Submit the class repository link in the Week 3 Day 1 Homework dropbox.

## Browser checks

The screenshots show the login form and the Home view with a simulated Facebook response. The browser test also checked a cancelled sign-in and return to the login screen. Live Facebook authorization requires your registered Meta app.

![Homework sign-in screen](screenshots/facebook-sign-in.png)

![Homework Home with simulated Facebook response](screenshots/facebook-mocked-success.png)
