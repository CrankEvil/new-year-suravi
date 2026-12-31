/**
 * PROJECT SURAVI — Google Apps Script
 *
 * 1. Open https://script.google.com
 * 2. Create a new project and paste this entire file into the editor.
 * 3. Click “Run” → createSuraviForm and approve the requested permissions.
 * 4. Open the Execution log to copy the published form link.
 *
 * The script creates the form in your own Google Drive account. If a form
 * with the same title already exists, it reuses that form instead of making
 * a duplicate. All seven questions are optional.
 */
function createSuraviForm() {
  const title = "A few things I'd love to know...";
  const questions = [
    'What was your favorite memory with me this year?',
    'Describe me in three words.',
    'Write 1 thing you wish I understood about you.',
    'Write 1 thing you want to do together this year.',
    'How much do you love me, my alien?',
    'Is there any chance for me to get you back if I kept waiting? Is that something you would genuinely want too?',
    'Write me a little New Year message.'
  ];

  // Reuse an empty form or an already-complete form with this exact title.
  let form = null;
  const existingFiles = DriveApp.getFilesByName(title);
  while (existingFiles.hasNext() && !form) {
    const file = existingFiles.next();
    try {
      const candidate = FormApp.openById(file.getId());
      const itemCount = candidate.getItems().length;
      if (itemCount === 0 || itemCount === questions.length) {
        form = candidate;
      }
    } catch (error) {
      // A non-Form Drive file can have the same name; ignore it.
    }
  }

  if (!form) {
    form = FormApp.create(title);
  }

  form.setDescription('All answers are optional. Write only what feels right.')
    .setConfirmationMessage('Thank you for sharing your thoughts.')
    .setCollectEmail(false);

  // Add questions only when the form is empty, preventing duplicates.
  if (form.getItems().length === 0) {
    questions.forEach(function (question, index) {
      const item = form.addParagraphTextItem();
      item.setTitle((index + 1) + '. ' + question);
      item.setRequired(false);
    });
  }

  // Log the links before sharing so they remain available even if sharing
  // is restricted by the Google account's Drive settings.
  Logger.log('FORM_READY');
  Logger.log('Published link: ' + form.getPublishedUrl());
  Logger.log('Edit link: ' + form.getEditUrl());

  try {
    const driveFile = DriveApp.getFileById(form.getId());
    driveFile.setSharing(
      DriveApp.Access.ANYONE_WITH_LINK,
      DriveApp.Permission.VIEW
    );
    Logger.log('Sharing: anyone with the link can view.');
  } catch (error) {
    Logger.log('Automatic sharing was not allowed: ' + error.message);
    Logger.log('Open the edit link, then set General access to Anyone with the link and Viewer.');
  }
}
