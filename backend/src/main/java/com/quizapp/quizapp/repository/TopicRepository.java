
package com.quizapp.quizapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.quizapp.quizapp.entity.TopicEntity;

public interface TopicRepository
        extends JpaRepository<TopicEntity, Long> {

}
