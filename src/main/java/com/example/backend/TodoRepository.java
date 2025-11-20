package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {
    // JpaRepository 已经内置了基础的 CRUD 方法，这里暂时不需要写任何代码！
    // 这体现了 Spring Data JPA 的强大之处。
}