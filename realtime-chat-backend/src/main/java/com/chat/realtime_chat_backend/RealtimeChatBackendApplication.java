package com.chat.realtime_chat_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration;

@SpringBootApplication(exclude = UserDetailsServiceAutoConfiguration.class)
public class RealtimeChatBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(RealtimeChatBackendApplication.class, args);
	}

}
