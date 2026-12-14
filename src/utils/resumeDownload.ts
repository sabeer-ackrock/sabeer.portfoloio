import { portfolioConfig } from '../config/portfolioConfig';

/**
 * Triggers resume download if a PDF path is configured in portfolioConfig.
 * Otherwise generates a clean HTML-based printable CV summary in a new tab
 * so recruiters never encounter a broken link.
 */
export function handleResumeDownload(): void {
  const { resumeUrl, resumeFileName, name, professionalTitle, location, experienceYears } =
    portfolioConfig.personal;

  if (resumeUrl && resumeUrl.trim().length > 0) {
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = resumeFileName || 'Sabeermohamed_J_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  // Fallback: open a clean, recruiter-ready printable summary window
  const { email, phoneDisplay, linkedinUrl, githubUrl } = portfolioConfig.contact;
  const { education, certifications, experience, projects } = portfolioConfig;

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${name} — Resume</title>
  <style>
    body { font-family: 'Segoe UI', system-ui, sans-serif; color: #111; max-width: 820px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    h1 { margin: 0; font-size: 28px; letter-spacing: 0.04em; }
    .subtitle { color: #555; font-size: 14px; margin-top: 4px; }
    .meta { font-size: 13px; color: #333; margin: 10px 0 20px; padding-bottom: 14px; border-bottom: 2px solid #D4AF37; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.14em; color: #8A6B14; margin: 22px 0 8px; border-bottom: 1px solid #e5e5e5; padding-bottom: 4px; }
    ul { margin: 6px 0 12px; padding-left: 18px; }
    li { margin-bottom: 4px; font-size: 13.5px; }
    .item-head { display: flex; justify-content: space-between; font-weight: 600; font-size: 14px; margin-top: 10px; }
    .note { background: #fdf9ec; border: 1px solid #e7d494; padding: 10px 14px; border-radius: 6px; font-size: 12px; margin-bottom: 18px; }
    @media print { .no-print { display: none; } body { margin: 16px auto; } }
  </style>
</head>
<body>
  <div class="note no-print">
    <strong>Printable Resume Preview:</strong> Add your PDF path to <code>resumeUrl</code> in <code>src/config/portfolioConfig.ts</code> for direct PDF download, or press <strong>Ctrl/Cmd + P</strong> to save this view as PDF.
  </div>
  <h1>${name}</h1>
  <div class="subtitle">${professionalTitle}</div>
  <div class="meta">
    ${location} &bull; ${experienceYears} Experience &bull; ${email} &bull; ${phoneDisplay}<br/>
    LinkedIn: ${linkedinUrl} &bull; GitHub: ${githubUrl}
  </div>

  <h2>Professional Summary</h2>
  <p style="font-size:13.5px;">I am a Full Stack Developer with 1.5 years of professional experience in developing, deploying, and maintaining business applications. My experience extends beyond coding into CRM sales, business development, client acquisition, requirement analysis, product demonstrations, and end-to-end software delivery.</p>

  <h2>Professional Experience</h2>
  ${experience
    .map(
      (exp) => `
    <div class="item-head"><span>${exp.company} — ${exp.role} (${exp.type})</span><span>${exp.period}</span></div>
    <ul>${exp.responsibilities.map((r) => `<li>${r}</li>`).join('')}</ul>`
    )
    .join('')}

  <h2>Selected Projects</h2>
  <ul>
    ${projects.map((p) => `<li><strong>${p.title}</strong> (${p.status}) — ${p.overview}</li>`).join('')}
  </ul>

  <h2>Education &amp; Certifications</h2>
  <p style="font-size:13.5px;"><strong>${education.degree}</strong> — ${education.institution} (Graduated: ${education.graduated})</p>
  ${certifications.map((c) => `<p style="font-size:13.5px;"><strong>${c.title}</strong> — ${c.issuer} (${c.date})</p>`).join('')}
</body>
</html>`;

  const win = window.open('', '_blank', 'noopener,noreferrer');
  if (win) {
    win.document.open();
    win.document.write(html);
    win.document.close();
  }
}
