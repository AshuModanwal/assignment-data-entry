package com.assignment.dataentry;

import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.core.env.Environment;

@Slf4j
@SpringBootApplication
public class DataEntryBackendApplication {

	public static void main(String[] args) {
		SpringApplication app = new SpringApplication(DataEntryBackendApplication.class);
		Environment env = app.run(args).getEnvironment();

		log.info("===========================================");
		log.info("Data Entry Backend Application Started");
		log.info("Application Name: {}", env.getProperty("spring.application.name"));
		log.info("Server Port: {}", env.getProperty("server.port"));
	}

}
