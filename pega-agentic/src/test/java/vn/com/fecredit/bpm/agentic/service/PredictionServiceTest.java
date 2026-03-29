package vn.com.fecredit.bpm.agentic.service;

import vn.com.fecredit.bpm.agentic.domain.MLModelEntity;
import vn.com.fecredit.bpm.agentic.domain.MLPredictionResultEntity;
import vn.com.fecredit.bpm.agentic.repository.MLModelRepository;
import vn.com.fecredit.bpm.agentic.repository.MLPredictionResultRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class PredictionServiceTest {

    @Mock private MLModelRepository modelRepository;
    @Mock private MLPredictionResultRepository resultRepository;

    @InjectMocks
    private PredictionService predictionService;

    @Test
    void testPredict_CheckPropensity() {
        MLModelEntity model = new MLModelEntity();
        model.setName("ChurnPredictor");
        model.setModelType("PREDICTIVE");

        when(modelRepository.findById(1L)).thenReturn(Optional.of(model));
        when(resultRepository.save(any())).thenAnswer(invocation -> invocation.getArgument(0));

        MLPredictionResultEntity result = predictionService.predict(1L, "C-101", Map.of("tenure", 5));
        
        assertNotNull(result);
        assertNotNull(result.getPredictedValue());
    }

    @Test
    void testRecordOutcome_AdaptiveLearning() {
        MLModelEntity model = new MLModelEntity();
        model.setModelType("ADAPTIVE");
        
        MLPredictionResultEntity result = new MLPredictionResultEntity();
        result.setModel(model);

        when(resultRepository.findById(1L)).thenReturn(Optional.of(result));
        when(resultRepository.save(any())).thenReturn(result);

        predictionService.recordOutcome(1L, "POSITIVE");
        
        assertEquals("POSITIVE", result.getActualOutcome());
    }
}
