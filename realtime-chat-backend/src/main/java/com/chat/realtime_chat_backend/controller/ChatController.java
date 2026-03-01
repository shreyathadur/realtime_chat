package com.chat.realtime_chat_backend.controller;

import com.chat.realtime_chat_backend.model.Message;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;

@Controller
public class ChatController {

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
        message.setType("JOIN");
        message.setTimestamp(System.currentTimeMillis());
        String content = message.getSender() + " joined the chat";
        message.setContent(content);
        System.out.println("✨ " + content);
        return message;
    }

    @MessageMapping("/leave")
    @SendTo("/topic/messages")
    public Message leave(@Payload Message message, SimpMessageHeaderAccessor headerAccessor) {
        message.setType("LEAVE");
        message.setTimestamp(System.currentTimeMillis());
        String content = message.getSender() + " left the chat";
        message.setContent(content);
        System.out.println("❌ " + content);
        return message;
    }
}