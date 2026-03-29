package vn.com.fecredit.bpm.integration.engine.connector;

import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;
import jakarta.mail.*;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Properties;

/**
 * Email Connector using Jakarta Mail for SMTP send.
 */
@Component
public class EmailConnector {

    private static final Logger log = LoggerFactory.getLogger(EmailConnector.class);

    public Map<String, Object> sendEmail(ConnectorDefinition connector, Map<String, Object> inputData) {
        try {
            String host = connector.getBaseUrl() != null ? connector.getBaseUrl() : "localhost";
            String port = String.valueOf(connector.getConnectionTimeoutMs() > 0 ? 587 : 587);

            Properties props = new Properties();
            props.put("mail.smtp.host", host);
            props.put("mail.smtp.port", port);
            props.put("mail.smtp.starttls.enable", "true");
            props.put("mail.smtp.auth", "true");

            String username = (String) inputData.getOrDefault("smtpUser", "");
            String password = (String) inputData.getOrDefault("smtpPassword", "");

            Session session = Session.getInstance(props, new Authenticator() {
                @Override
                protected PasswordAuthentication getPasswordAuthentication() {
                    return new PasswordAuthentication(username, password);
                }
            });

            MimeMessage message = new MimeMessage(session);
            message.setFrom(new InternetAddress((String) inputData.getOrDefault("from", username)));
            message.setRecipients(Message.RecipientType.TO,
                    InternetAddress.parse((String) inputData.getOrDefault("to", "")));
            message.setSubject((String) inputData.getOrDefault("subject", ""));
            message.setText((String) inputData.getOrDefault("body", ""), "utf-8", "html");

            Transport.send(message);

            Map<String, Object> result = new LinkedHashMap<>();
            result.put("success", true);
            result.put("to", inputData.get("to"));
            result.put("subject", inputData.get("subject"));
            result.put("connector", connector.getName());
            return result;

        } catch (Exception e) {
            log.error("Email connector error [{}]: {}", connector.getName(), e.getMessage());
            return Map.of("success", false, "error", e.getMessage());
        }
    }

    public Map<String, Object> execute(ConnectorDefinition connector, Map<String, Object> inputData) {
        return sendEmail(connector, inputData != null ? inputData : Map.of());
    }
}
