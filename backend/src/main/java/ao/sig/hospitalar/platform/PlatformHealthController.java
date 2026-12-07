package ao.sig.hospitalar.platform;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/platform")
public class PlatformHealthController {

    @GetMapping("/health")
    public HealthResponse health() {
        return new HealthResponse("UP", "foundation-prototype");
    }

    public record HealthResponse(String status, String stage) {
    }
}
