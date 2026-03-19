package com.antigravity.pega.service;

import com.antigravity.pega.domain.UISection;
import com.antigravity.pega.repository.UISectionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UISectionService {
    private final UISectionRepository repository;

    public List<UISection> getAllSections() {
        return repository.findAll();
    }

    public Optional<UISection> getSectionByName(String name) {
        return repository.findByName(name);
    }

    public UISection saveSection(UISection section) {
        return repository.save(section);
    }

    public void deleteSection(Long id) {
        repository.deleteById(id);
    }

    public void deleteSectionByName(String name) {
        repository.findByName(name).ifPresent(repository::delete);
    }
}
