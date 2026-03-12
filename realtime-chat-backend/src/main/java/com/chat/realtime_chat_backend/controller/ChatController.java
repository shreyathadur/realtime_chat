package com.chat.realtime_chat_backend.controller;

import com.chat.realtime_chat_backend.model.Message;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;

import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Controller
public class ChatController {

    // Thread-safe set to track active users
    private final Set<String> activeUsers = ConcurrentHashMap.newKeySet();

    @MessageMapping("/chat")
    @SendTo("/topic/messages")
    public Message sendMessage(@Payload Message message, SimpMessageHeaderAccessor headerAccessor) {
        message.setType("CHAT");
        message.setTimestamp(System.currentTimeMillis());
        System.out.println("📤 Message from " + message.getSender() + ": " + message.getContent());
        return message;
    }

    @MessageMapping("/join")
    @SendTo("/topic/messages")
    public Message join(@Payload Message message, SimpMessageHeaderAccessor headerAccessor) {
        activeUsers.add(message.getSender());
        
        message.setType("JOIN");
        message.setTimestamp(System.currentTimeMillis());
        message.setActiveUsers(activeUsers);
        message.setContent("joined the chat");
        
        System.out.println("✨ " + message.getSender() + " joined");
        return message;
    }

    @MessageMapping("/leave")
    @SendTo("/topic/messages")
    public Message leave(@Payload Message message, SimpMessageHeaderAccessor headerAccessor) {
        activeUsers.remove(message.getSender());
        
        message.setType("LEAVE");
        message.setTimestamp(System.currentTimeMillis());
        message.setActiveUsers(activeUsers);
        message.setContent("left the chat");
        
        System.out.println("❌ " + message.getSender() + " left");
        return message;
    }
    
    @MessageMapping("/typing")
    @SendTo("/topic/messages")
    public Message typing(@Payload Message message, SimpMessageHeaderAccessor headerAccessor) {
        message.setType("TYPING");
        message.setTimestamp(System.currentTimeMillis());
        return message;
    }
}