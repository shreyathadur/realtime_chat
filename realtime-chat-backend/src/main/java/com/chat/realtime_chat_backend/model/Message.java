package com.chat.realtime_chat_backend.model;

public class Message {

    private String sender;
    private String content;
    private String type;
    private long timestamp;
    private java.util.Set<String> activeUsers;

    public Message() {}

    public Message(String sender, String content, String type) {
        this.sender = sender;
        this.content = content;
        this.type = type;
        this.timestamp = System.currentTimeMillis();
    }

    public String getSender() { return sender; }
    public void setSender(String sender) { this.sender = sender; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public long getTimestamp() { return timestamp; }
    public void setTimestamp(long timestamp) { this.timestamp = timestamp; }

    public java.util.Set<String> getActiveUsers() { return activeUsers; }
    public void setActiveUsers(java.util.Set<String> activeUsers) { this.activeUsers = activeUsers; }
}

