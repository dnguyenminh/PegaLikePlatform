package com.antigravity.pega;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EntityScan(basePackages = "com.antigravity.pega")
@EnableJpaRepositories(basePackages = "com.antigravity.pega")
@ComponentScan(basePackages = "com.antigravity.pega")
@EnableAsync
public class PegaBpmBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(PegaBpmBackendApplication.class, args);
	}

}
