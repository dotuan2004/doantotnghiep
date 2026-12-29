package org.example.laptopstore.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.example.laptopstore.entity.ProductOption;
import org.example.laptopstore.repository.ProductOptionRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class GeminiAiService {
    private final ProductOptionRepository productOptionRepository;
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${gemini.api-key:}")
    private String apiKey;
    @Value("${gemini.model:gemini-3.8-flash}")
    private String model;

    public GeminiAiService(ProductOptionRepository productOptionRepository) {
        this.productOptionRepository = productOptionRepository;
    }

    private List<ProductOption> catalog() {
        return productOptionRepository.getAllProductOptions("", null, null, null, null, "createdAt", "desc", PageRequest.of(0, 50)).getContent();
    }

    private String catalogText(List<ProductOption> options) {
        return options.stream().map(o -> String.format("id=%d | %s %s | gia=%s VND | CPU=%s | GPU=%s | RAM=%s | SSD=%s | man hinh=%s %s",
                o.getId(), o.getProduct().getName(), o.getCode(), o.getPrice(), o.getCpu(), o.getGpu(), o.getRam(), o.getStorage(), o.getDisplaySize(), o.getDisplayResolution()))
                .collect(Collectors.joining("\n"));
    }

    private String callGemini(String prompt) {
        if (apiKey == null || apiKey.isBlank()) return null;
        for (int attempt = 0; attempt < 3; attempt++) {
        try {
            String url = "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent?key=" + apiKey;
            Map<String, Object> body = Map.of("contents", List.of(Map.of("parts", List.of(Map.of("text", prompt)))));
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            ResponseEntity<String> res = restTemplate.postForEntity(url, new HttpEntity<>(body, headers), String.class);
            JsonNode root = objectMapper.readTree(res.getBody());
            return root.path("candidates").get(0).path("content").path("parts").get(0).path("text").asText();
        } catch (Exception e) {
            System.out.println("Gemini call failed: " + e);
            try { Thread.sleep(2000); } catch (InterruptedException ignored) {}
        }
        }
        return null;
    }

    public Map<String, Object> chat(String message) {
        List<ProductOption> options = catalog();
        String prompt = "Ban la tro ly tu van laptop cua cua hang. Chi tu van dua tren danh sach san pham sau, khong bia san pham. Tra loi bang tieng Viet, ngan gon, neu phu hop hay goi y 2-3 san pham kem gia va ly do.\nDanh sach:\n" + catalogText(options) + "\nKhach hoi: " + message;
        String answer = callGemini(prompt);
        if (answer == null) answer = "Hien tai tro ly AI chua duoc cau hinh Gemini API key. Ban hay cho biet nhu cau va ngan sach, nhan vien se tu van them.";
        return Map.of("answer", answer);
    }

    public Map<String, Object> recommend(String need, Long budget) {
        List<ProductOption> options = catalog();
        String prompt = "Tu danh sach laptop sau, chon toi da 5 san pham phu hop nhat voi nhu cau: " + need + (budget != null ? ", ngan sach " + budget + " VND" : "") + ". Chi tra ve JSON dang [{\"id\":1,\"reason\":\"...\"}], khong giai thich them.\n" + catalogText(options);
        String raw = callGemini(prompt);
        List<Map<String, Object>> result = new ArrayList<>();
        if (raw != null) {
            try {
                String json = raw.replaceAll("(?s)```json|```", "").trim();
                for (JsonNode node : objectMapper.readTree(json)) {
                    long id = node.path("id").asLong();
                    options.stream().filter(o -> o.getId() == id).findFirst().ifPresent(o -> result.add(Map.of(
                            "id", o.getId(), "name", o.getProduct().getName() + " " + o.getCode(),
                            "price", o.getPrice(), "reason", node.path("reason").asText())));
                }
            } catch (Exception ignored) {}
        }
        if (result.isEmpty()) {
            options.stream().filter(o -> budget == null || o.getPrice().longValue() <= budget).limit(5)
                    .forEach(o -> result.add(Map.of("id", o.getId(), "name", o.getProduct().getName() + " " + o.getCode(), "price", o.getPrice(), "reason", "San pham noi bat trong tam gia")));
        }
        return Map.of("recommendations", result);
    }
}
