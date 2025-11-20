package com.example.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Sort;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
// ⚠️ 关键点：允许来自前端 Vite 开发服务器的跨域请求
@CrossOrigin(origins = "http://localhost:5173") 
public class TodoController {

    @Autowired
    private TodoRepository todoRepository;

    // 1. 获取列表 (按创建时间倒序，最新的在最上面)
    @GetMapping
    public List<Todo> getAllTodos() {
        return todoRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    // 2. 添加待办
    @PostMapping
    public Todo createTodo(@RequestBody Todo todo) {
        return todoRepository.save(todo);
    }

    // 3. 更新状态 (标记完成/未完成)
    @PutMapping("/{id}")
    public Todo updateTodo(@PathVariable Long id, @RequestBody Todo todoDetails) {
        return todoRepository.findById(id)
                .map(todo -> {
                    todo.setCompleted(todoDetails.getCompleted());
                    // 如果前端传了 title/description 也可以顺便更新
                    if(todoDetails.getTitle() != null) todo.setTitle(todoDetails.getTitle());
                    return todoRepository.save(todo);
                })
                .orElseThrow(() -> new RuntimeException("Todo not found with id " + id));
    }

    // 4. 删除待办
    @DeleteMapping("/{id}")
    public void deleteTodo(@PathVariable Long id) {
        todoRepository.deleteById(id);
    }
}