package org.example.laptopstore.controller;

import lombok.RequiredArgsConstructor;
import org.example.laptopstore.dto.response.ApiResponse;
import org.example.laptopstore.service.GeminiAiService;
import org.example.laptopstore.util.Constant;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/v1/ai")
public class AiController {
    private final GeminiAiService geminiAiService;

    @PostMapping("/chat")
    public ApiResponse<Object> chat(@RequestBody Map<String, String> body) {
        return ApiResponse.builder().code(HttpStatus.OK.value()).message(Constant.SUCCESS_MESSAGE)
                .data(geminiAiService.chat(body.getOrDefault("message", ""))).build();
    }

    @PostMapping("/recommend")
    public ApiResponse<Object> recommend(@RequestBody Map<String, Object> body) {
        Long budget = body.get("budget") == null ? null : Long.valueOf(body.get("budget").toString());
        return ApiResponse.builder().code(HttpStatus.OK.value()).message(Constant.SUCCESS_MESSAGE)
                .data(geminiAiService.recommend(String.valueOf(body.getOrDefault("need", "")), budget)).build();
    }
}
