
package com.quizapp.quizapp.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.quizapp.quizapp.dto.TopicRequest;
import com.quizapp.quizapp.entity.TopicEntity;
import com.quizapp.quizapp.repository.TopicRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class TopicService {

    private final TopicRepository topicRepository;

    // CREATE TOPIC
    public TopicEntity addTopic(TopicRequest request) {

        TopicEntity topic = new TopicEntity();

        topic.setTitle(request.getTitle());
        topic.setDescription(request.getDescription());

        return topicRepository.save(topic);
    }

    // GET ALL TOPICS
    public List<TopicEntity> getAllTopics() {

        return topicRepository.findAll();
    }

    // GET TOPIC BY ID
    public TopicEntity getTopicById(Long id) {

        return topicRepository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Topic not found"
                    )
                );
    }

    // UPDATE TOPIC
    public TopicEntity updateTopic(
            Long id, TopicRequest request) {

        TopicEntity topic = getTopicById(id);

        topic.setTitle(request.getTitle());
        topic.setDescription(request.getDescription());

        return topicRepository.save(topic);
    }

    // DELETE TOPIC
    public String deleteTopic(Long id) {

        TopicEntity topic = getTopicById(id);

        topicRepository.delete(topic);

        return "Topic deleted successfully";
    }
}
