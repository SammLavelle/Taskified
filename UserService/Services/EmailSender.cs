using System.Net;
using System.Net.Mail;
using Microsoft.AspNetCore.Identity.UI.Services;
using Microsoft.Extensions.Options;
using UserService.Options;

namespace UserService.Services;

public class EmailSender : IEmailSender
{
    private readonly MailtrapOptions _options;
    private readonly IWebHostEnvironment _env;
    public EmailSender(IOptions<MailtrapOptions> optionsAccessor, IWebHostEnvironment env)
    {
        _options = optionsAccessor.Value;
        _env = env;
    }

    public async Task SendEmailAsync(string toEmail, string subject, string message)
    {
        Console.WriteLine($"📧 SendEmailAsync called for {toEmail}");
        if (string.IsNullOrEmpty(_options.UserName) || string.IsNullOrEmpty(_options.Password))
        {
            throw new Exception("Mailtrap credentials not configured");
        }

        await Execute(_options, subject, message, toEmail);
    }

    public async Task Execute(MailtrapOptions options, string subject, string message, string toEmail)
    {
            using var client = new SmtpClient(options.Host, options.Port)
            {
                Credentials = new NetworkCredential(options.UserName, options.Password),
                EnableSsl = true
            };
            
            var templatePath = Path.Combine(_env.ContentRootPath, "EmailTemplates", "ConfirmEmailTemplate.html");
            var template = await File.ReadAllTextAsync(templatePath);
            var htmlMessage = template.Replace("{{Message}}", message);

            var mailMessage = new MailMessage
            {
                From = new MailAddress("no-reply@taskified.com", "Taskified"),
                Subject = subject,
                Body = htmlMessage,
                IsBodyHtml = true
            };

            mailMessage.To.Add(toEmail);

            await client.SendMailAsync(mailMessage);
    }
    
}