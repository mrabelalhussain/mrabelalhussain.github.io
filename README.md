# Md Belal Hussain — Bilingual Portfolio

Professional, responsive portfolio website with a white/black/navy-blue color scheme.

## Included features
- English and Bangla language switch at the bottom
- Light and dark mode switch at the bottom
- LinkedIn links already connected to your profile
- Responsive layout for mobile and desktop
- Profile photo preview control
- Editable personal details in `config.js`
- GitHub Pages compatible; no build system or backend required

## Your LinkedIn profile
The website is connected to:
https://www.linkedin.com/in/md-belal-hussain-bb85b4449

To change it in the future, edit the `linkedin` value in `config.js`.

## Edit your personal information
Open `config.js` and update your name, professional title, short introduction, location, About text, contact text, LinkedIn URL, and email address.

Bangla text fields end in `Bn`. Edit the translation labels for skills and projects in the `words` object inside `script.js`.

## Add your profile photo permanently
1. Copy your image into the `assets` folder (example: `assets/belal-photo.jpg`).
2. Open `index.html`.
3. Find `id="profileImage"` and change the image `src` from `assets/profile-placeholder.svg` to `assets/belal-photo.jpg`.
4. Upload both the updated `index.html` and image to GitHub.

The Change Photo button only previews a selected image in the current browser. It does not permanently upload the image to your website.

## Publish using GitHub Pages
1. Create a GitHub repository (example: `belal-portfolio`).
2. Upload all files and the `assets` folder, keeping the same folder structure.
3. Go to repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)`, then click **Save**.
6. GitHub will show your published website link in the Pages settings.

## Update after publishing
Edit the relevant file in your GitHub repository and commit the changes. GitHub Pages will publish the updated static website.

## Important
GitHub Pages is a static hosting service. Visitors cannot permanently edit your website through the photo preview. To make permanent changes, you must have access to the GitHub repository and update the website files.


## Skills section
The Skills section intentionally contains one item only: **Security and Investigations**. Its description is presented as an area of interest, not a claim of professional expertise.
