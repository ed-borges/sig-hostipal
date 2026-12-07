package ao.sig.hospitalar.platform;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class PlatformHealthControllerTest {

    @Test
    void exposesOnlyNonSensitivePlatformStatus() {
        PlatformHealthController controller = new PlatformHealthController();

        PlatformHealthController.HealthResponse response = controller.health();

        assertThat(response.status()).isEqualTo("UP");
        assertThat(response.stage()).isEqualTo("foundation-prototype");
    }
}
