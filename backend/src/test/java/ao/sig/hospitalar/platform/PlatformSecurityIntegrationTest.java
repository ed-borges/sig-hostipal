package ao.sig.hospitalar.platform;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class PlatformSecurityIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void exposesOnlyMinimalPublicHealthResponses() throws Exception {
        mockMvc.perform(get("/api/v1/platform/health"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("UP"))
            .andExpect(jsonPath("$.stage").value("foundation-prototype"));

        mockMvc.perform(get("/actuator/health"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.status").value("UP"))
            .andExpect(jsonPath("$.components").doesNotExist());
    }

    @Test
    void deniesAllUnimplementedBusinessRoutes() throws Exception {
        mockMvc.perform(get("/api/v1/patients"))
            .andExpect(status().isForbidden());
    }
}
