# CONNECT 22 SharePoint Homepage

This project contains the CONNECT 22 homepage for SharePoint Online. It includes:

- The **Home** web part, which displays the dashboard content.
- The **Connect22Header** application customizer, which displays the shared header and footer.

## 1. Access the source code

The GitHub repository is public: [AbhishekPal401/connect22-intranet](https://github.com/AbhishekPal401/connect22-intranet).

To download the code without installing developer tools:

1. Open the repository link.
2. Select **Code**, then **Download ZIP**.
3. Extract the ZIP file on your computer.

## 2. Choose how to install it

The simplest option is to use the packaged SharePoint app (`.sppkg`) supplied by the project team. You do not need to open or edit the source code to install that package.

The package output path is:

```text
sharepoint/solution/connect-22-intranet.sppkg
```

The `.sppkg` file is the installable app; do not upload the source-code ZIP to SharePoint.

**Important:** Git excludes `.sppkg` files, so the package is not included in the GitHub repository or its ZIP download. Ask the project team for the approved release package. If you have only downloaded the source code, a developer can generate the package using the steps in [Build a package from source](#build-a-package-from-source). Confirm that the package was built from the intended release before uploading it.

## 3. Upload the package to SharePoint

You need a Microsoft 365 / SharePoint administrator to upload an app to the tenant App Catalog. A site owner can create the homepage, but may not have permission to publish the package.

1. Sign in to your organization's **SharePoint admin center**.
2. Open **More features** and select **Apps** to open the App Catalog. Your administrator may need to create the App Catalog if the tenant does not have one.
3. Open **Apps for SharePoint**.
4. Select **Upload** and choose `connect-22-intranet.sppkg`.
5. Review the deployment choice shown by SharePoint:
   - Choose **Make this solution available to all sites in the organization** (wording may vary) to deploy the CONNECT 22 header and footer tenant-wide.
   - For a pilot or a single site, enable the package without selecting the all-sites option. Then install the app on the target site as described below.
6. Confirm the deployment and wait for SharePoint to finish processing the package.

For a tenant-wide rollout, start with a test site if possible. The all-sites option can make the header and footer available across the tenant.

### Install on one site only

If the package was enabled only for selected sites:

1. Open the SharePoint site where CONNECT 22 should appear.
2. Open **Site contents** and choose **New** > **App** (or **Add an app**, depending on your SharePoint interface).
3. Find the CONNECT 22 solution (it may be listed as `connect-22-intranet-client-side-solution`) and select **Add**.
4. Wait for installation to complete.

## 4. Add the homepage to a SharePoint page

1. Open the site where the package is available.
2. Create a modern page, or edit the page that should host the homepage.
3. Select the **+** button to add a web part.
4. Search for **Home**, select it, and add it to the page. A full-width section is recommended for the intended layout.
5. Select **Publish** or **Republish**.
6. If this should be the site's landing page, ask a site owner to use the page's **Make homepage** option.

The header and footer are supplied by the application customizer; the **Home** web part supplies the dashboard in the page body.

## Build a package from source

Use this section when you need to create a new `.sppkg` from the source code. It requires a developer or IT support person.

1. Install a supported version of [Node.js](https://nodejs.org/): **22.14 or later in the 22.x line, 24.x, or 26.x**.
2. Download and extract this repository, then open a terminal in the extracted project folder (the folder containing `package.json`).
3. Run:

   ```bash
   npm ci
   npm run build
   ```

4. When the build succeeds, find the generated package at:

   ```text
   sharepoint/solution/connect-22-intranet.sppkg
   ```

5. Give that `.sppkg` file to the SharePoint administrator to upload using the steps above.

## Important notes

- The dashboard's attendance, weather, news, and events currently use sample data. They are not connected to your organization's HR, weather, news, or calendar systems.
- The live clock uses the Doha time zone. Prayer times are requested from [AlAdhan](https://api.aladhan.com/); the user's browser must be able to reach that service for the next-prayer display to update.
- Use your organization's own administrator and site-owner accounts. Do not share administrator passwords.

## References

- [SharePoint Framework overview](https://learn.microsoft.com/sharepoint/dev/spfx/sharepoint-framework-overview)
- [Deploy an Application Customizer to SharePoint](https://learn.microsoft.com/sharepoint/dev/spfx/extensions/get-started/serving-your-extension-from-sharepoint)
- [SharePoint Framework tenant-wide extension deployment](https://learn.microsoft.com/sharepoint/dev/spfx/extensions/basics/tenant-wide-deployment-extensions)
