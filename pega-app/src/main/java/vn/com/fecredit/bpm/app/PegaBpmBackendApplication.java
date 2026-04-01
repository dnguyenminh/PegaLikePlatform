package vn.com.fecredit.bpm.app;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EntityScan(basePackages = "vn.com.fecredit.bpm")
@EnableJpaRepositories(basePackages = "vn.com.fecredit.bpm")
@ComponentScan(basePackages = "vn.com.fecredit.bpm")
@EnableAsync
@EnableScheduling
public class PegaBpmBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(PegaBpmBackendApplication.class, args);
	}

}
