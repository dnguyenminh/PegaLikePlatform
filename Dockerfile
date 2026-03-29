# Multi-stage Dockerfile for BPM Platform
# Stage 1: Build
FROM eclipse-temurin:21-jdk-alpine AS builder
WORKDIR /app
COPY gradlew gradlew.bat settings.gradle build.gradle ./
COPY gradle/ gradle/
COPY pega-core/ pega-core/
COPY pega-case/ pega-case/
COPY pega-workflow/ pega-workflow/
COPY pega-decision/ pega-decision/
COPY pega-data/ pega-data/
COPY pega-integration/ pega-integration/
COPY pega-sla/ pega-sla/
COPY pega-security/ pega-security/
COPY pega-reporting/ pega-reporting/
COPY pega-ui/ pega-ui/
COPY pega-notification/ pega-notification/
COPY pega-agentic/ pega-agentic/
COPY pega-devops/ pega-devops/
COPY pega-app/ pega-app/
RUN chmod +x gradlew && ./gradlew :pega-app:bootJar --no-daemon -x test

# Stage 2: Runtime
FROM eclipse-temurin:21-jre-alpine
RUN addgroup -S bpm && adduser -S bpm -G bpm
WORKDIR /app
COPY --from=builder /app/pega-app/build/libs/*.jar app.jar
RUN chown -R bpm:bpm /app
USER bpm
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:8080/actuator/health || exit 1
ENTRYPOINT ["java", "--enable-preview", "-jar", "app.jar"]
