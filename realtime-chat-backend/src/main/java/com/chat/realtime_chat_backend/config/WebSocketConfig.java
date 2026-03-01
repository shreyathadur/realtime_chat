package com.chat.realtime_chat_backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void configureMessageBroker(MessageBrokerRegistry config) {
        // Enable simple in-memory message broker to send messages to subscribers
        config.enableSimpleBroker("/topic");
        // Prefix for messages bound for @MessageMapping methods
        config.setApplicationDestinationPrefixes("/app");
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // Register /ws endpoint with SockJS fallback
        // Use allowedOriginPatterns instead of allowedOrigins to avoid CORS issues with credentials
        registry.addEndpoint("/ws")
                .setAllowedOriginPatterns("*")  // Allow all origins dynamically
                .withSockJS();
        
        // Also add native WebSocket endpoint for better compatibility
        registry.addEndpoint("/ws")
                .setAllowedOriginPatterns("*");
    }
}

