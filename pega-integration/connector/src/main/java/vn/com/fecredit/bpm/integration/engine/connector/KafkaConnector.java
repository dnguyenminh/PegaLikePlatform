package vn.com.fecredit.bpm.integration.engine.connector;

import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.kafka.clients.producer.KafkaProducer;
import org.apache.kafka.clients.producer.ProducerConfig;
import org.apache.kafka.clients.producer.ProducerRecord;
import org.apache.kafka.common.serialization.StringSerializer;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Properties;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Kafka Connector — Spring Kafka producer for publishing events.
 */
@Component
public class KafkaConnector {

    private static final Logger log = LoggerFactory.getLogger(KafkaConnector.class);

    private final ObjectMapper objectMapper;
    private final ConcurrentHashMap<String, KafkaProducer<String, String>> producers = new ConcurrentHashMap<>();

    public KafkaConnector(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public Map<String, Object> publish(ConnectorDefinition connector, Map<String, Object> inputData) {
        try {
            String topic = connector.getKafkaTopic();
            if (topic == null || topic.isBlank()) {
                return Map.of("success", false, "error", "No Kafka topic defined");
            }

            KafkaProducer<String, String> producer = producers.computeIfAbsent(
                    connector.getName(), k -> buildProducer(connector));

            String payload = objectMapper.writeValueAsString(inputData);
            String key = inputData != null ? String.valueOf(inputData.getOrDefault("key", "default")) : "default";

            var record = new ProducerRecord<>(topic, key, payload);
            var metadata = producer.send(record).get();

            Map<String, Object> result = new LinkedHashMap<>();
            result.put("success", true);
            result.put("topic", metadata.topic());
            result.put("partition", metadata.partition());
            result.put("offset", metadata.offset());
            result.put("connector", connector.getName());
            return result;

        } catch (Exception e) {
            log.error("Kafka connector error [{}]: {}", connector.getName(), e.getMessage());
            return Map.of("success", false, "error", e.getMessage());
        }
    }

    private KafkaProducer<String, String> buildProducer(ConnectorDefinition connector) {
        Properties props = new Properties();
        String bootstrapServers = connector.getKafkaBootstrapServers() != null
                ? connector.getKafkaBootstrapServers()
                : "localhost:9092";
        props.put(ProducerConfig.BOOTSTRAP_SERVERS_CONFIG, bootstrapServers);
        props.put(ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG, StringSerializer.class.getName());
        props.put(ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG, StringSerializer.class.getName());
        props.put(ProducerConfig.ACKS_CONFIG, "all");
        props.put(ProducerConfig.RETRIES_CONFIG, 3);
        return new KafkaProducer<>(props);
    }
}
