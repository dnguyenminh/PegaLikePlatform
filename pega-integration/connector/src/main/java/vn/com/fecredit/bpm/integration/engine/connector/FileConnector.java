package vn.com.fecredit.bpm.integration.engine.connector;

import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.channels.FileChannel;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * File Connector using Java NIO FileChannel for read/write operations.
 */
@Component
public class FileConnector {

    private static final Logger log = LoggerFactory.getLogger(FileConnector.class);

    public Map<String, Object> read(ConnectorDefinition connector, String filePath) {
        Path path = resolveFilePath(connector, filePath);
        try (FileChannel channel = FileChannel.open(path, StandardOpenOption.READ)) {
            ByteBuffer buffer = ByteBuffer.allocate((int) channel.size());
            channel.read(buffer);
            buffer.flip();
            String content = StandardCharsets.UTF_8.decode(buffer).toString();

            Map<String, Object> result = new LinkedHashMap<>();
            result.put("success", true);
            result.put("content", content);
            result.put("size", channel.size());
            result.put("path", path.toString());
            return result;

        } catch (IOException e) {
            log.error("File read error [{}]: {}", connector.getName(), e.getMessage());
            return Map.of("success", false, "error", e.getMessage());
        }
    }

    public Map<String, Object> write(ConnectorDefinition connector, String filePath,
                                     String content, boolean append) {
        Path path = resolveFilePath(connector, filePath);
        try {
            // Ensure parent directories exist
            Files.createDirectories(path.getParent());

            OpenOption[] options = append
                    ? new OpenOption[]{StandardOpenOption.CREATE, StandardOpenOption.APPEND}
                    : new OpenOption[]{StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING, StandardOpenOption.WRITE};

            try (FileChannel channel = FileChannel.open(path, options)) {
                ByteBuffer buffer = StandardCharsets.UTF_8.encode(content);
                long written = 0;
                while (buffer.hasRemaining()) {
                    written += channel.write(buffer);
                }
                Map<String, Object> result = new LinkedHashMap<>();
                result.put("success", true);
                result.put("bytesWritten", written);
                result.put("path", path.toString());
                return result;
            }

        } catch (IOException e) {
            log.error("File write error [{}]: {}", connector.getName(), e.getMessage());
            return Map.of("success", false, "error", e.getMessage());
        }
    }

    public Map<String, Object> execute(ConnectorDefinition connector, Map<String, Object> inputData) {
        String operation = inputData != null ? (String) inputData.getOrDefault("operation", "read") : "read";
        String filePath = inputData != null ? (String) inputData.getOrDefault("filePath", "") : "";
        return switch (operation) {
            case "write" -> write(connector, filePath,
                    (String) inputData.getOrDefault("content", ""), false);
            case "append" -> write(connector, filePath,
                    (String) inputData.getOrDefault("content", ""), true);
            default -> read(connector, filePath);
        };
    }

    private Path resolveFilePath(ConnectorDefinition connector, String filePath) {
        String base = connector.getBaseUrl() != null ? connector.getBaseUrl() : "";
        return Path.of(base, filePath);
    }
}
