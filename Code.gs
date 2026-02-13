/**
 * Two Empires – Contact form to Gmail
 * Deploy as Web app (Execute as: Me, Who has access: Anyone)
 * Form POSTs here; we email the data to RECIPIENT and redirect to their done page.
 */

var RECIPIENT = 'shadowblaze867@gmail.com';

function doPost(e) {
  try {
    var params = e.parameter;
    var name = params.name || '(none)';
    var email = params.email || '(none)';
    var empire = params.empire || '(none)';
    var message = params.message || '(none)';
    var redirect = params.redirect || '';

    var subject = 'Two Empires contact from ' + name;
    var body =
      'Name: ' + name + '\n' +
      'Email: ' + email + '\n' +
      'Interested in: ' + empire + '\n\n' +
      'Message:\n' + message;

    GmailApp.sendEmail(RECIPIENT, subject, body);

    var doneUrl = redirect.indexOf('http') === 0 ? redirect : '';
    var html = doneUrl
      ? '<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0;url=' + doneUrl + '"></head><body>Sent. Redirecting...</body></html>'
      : '<!DOCTYPE html><html><body style="font-family:sans-serif;padding:2rem;text-align:center;"><h1>Message sent</h1><p>Thanks for reaching out.</p></body></html>';

    return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
