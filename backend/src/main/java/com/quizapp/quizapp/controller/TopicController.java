
package com.quizapp.quizapp.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.quizapp.quizapp.dto.TopicRequest;
import com.quizapp.quizapp.entity.TopicEntity;
import com.quizapp.quizapp.service.TopicService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/topics")
@RequiredArgsConstructor
public class TopicController {

    private final TopicService topicService;

    // CREATE TOPIC
    @PostMapping("/add")
    public ResponseEntity<TopicEntity> addTopic(
            @RequestBody TopicRequest request) {

        TopicEntity topic = topicService.addTopic(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(topic);
    }

    // GET ALL TOPICS
    @GetMapping("/all")
    public ResponseEntity<List<TopicEntity>> getAllTopics() {

        List<TopicEntity> topics =
                topicService.getAllTopics();

        return ResponseEntity.ok(topics);
    }

    // GET TOPIC BY ID
    @GetMapping("/{id}")
    public ResponseEntity<TopicEntity> getTopicById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                topicService.getTopicById(id)
        );
    }

    // UPDATE TOPIC
    @PutMapping("/update/{id}")
    public ResponseEntity<TopicEntity> updateTopic(
            @PathVariable Long id,
            @RequestBody TopicRequest request) {

        TopicEntity topic =
                topicService.updateTopic(id, request);

        return ResponseEntity.ok(topic);
    }

    // DELETE TOPIC
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteTopic(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                topicService.deleteTopic(id)
        );
    }
}
