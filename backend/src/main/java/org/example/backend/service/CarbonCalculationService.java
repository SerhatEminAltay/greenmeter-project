package org.example.backend.service;

import org.example.backend.entity.CarbonCalculationEntity;
import org.example.backend.repository.CarbonCalculationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CarbonCalculationService {

    @Autowired
    private CarbonCalculationRepository repository;

    /*
     * ══════════════════════════════════════════════════════════════════
     *  EMİSYON FAKTÖRLERİ — Gerçek Uluslararası Kaynaklar
     * ══════════════════════════════════════════════════════════════════
     *
     *  EF_ELECTRICITY   → IEA (2023), Türkiye elektrik üretim karması
     *                     kaynak: IEA CO₂ Emissions from Fuel Combustion 2023
     *
     *  EF_NATURAL_GAS   → IPCC AR5 / DEFRA 2023 Conversion Factors
     *                     kaynak: DEFRA UK GHG Conversion Factors 2023
     *
     *  EF_CAR_PETROL    → DEFRA 2023 — ortalama benzinli binek araç
     *  EF_CAR_DIESEL    → DEFRA 2023 — ortalama dizel binek araç
     *  EF_CAR_ELECTRIC  → DEFRA 2023 — batarya elektrikli araç (grid dahil)
     *  EF_PUBLIC_TRANS  → DEFRA 2023 — yerel otobüs ortalaması
     *
     *  EF_FLIGHT        → DEFRA 2023 — kısa/orta mesafe uçuş, kişi başı
     *
     *  EF_RED_MEAT      → IPCC AR6 (2022), Annex III, Table 7.SM.7
     *                     sığır eti yaşam döngüsü ortalaması
     *
     *  EF_WASTE         → DEFRA 2023 — genel katı atık (karışık)
     *
     *  EF_PETROL_LITER  → DEFRA 2023 — benzin yakıt tüketimi (litre bazlı)
     *  EF_DIESEL_LITER  → DEFRA 2023 — dizel yakıt tüketimi (litre bazlı)
     * ══════════════════════════════════════════════════════════════════
     */

    // Bireysel
    private static final double EF_ELECTRICITY   = 0.400;  // kgCO₂/kWh   — IEA 2023 (TR)
    private static final double EF_NATURAL_GAS   = 2.04;   // kgCO₂/m³    — DEFRA 2023
    private static final double EF_CAR_PETROL    = 0.170;  // kgCO₂/km    — DEFRA 2023
    private static final double EF_CAR_DIESEL    = 0.168;  // kgCO₂/km    — DEFRA 2023
    private static final double EF_CAR_ELECTRIC  = 0.053;  // kgCO₂/km    — DEFRA 2023
    private static final double EF_PUBLIC_TRANS  = 0.089;  // kgCO₂/km    — DEFRA 2023
    private static final double EF_FLIGHT        = 0.255;  // kgCO₂/km    — DEFRA 2023
    private static final double EF_RED_MEAT      = 27.0;   // kgCO₂e/kg   — IPCC AR6 2022
    private static final double EF_WASTE         = 0.467;  // kgCO₂/kg    — DEFRA 2023

    // Kurumsal (litre bazlı Scope 1)
    private static final double EF_PETROL_LITER  = 2.35;   // kgCO₂/lt    — DEFRA 2023
    private static final double EF_DIESEL_LITER  = 2.50;   // kgCO₂/lt    — DEFRA 2023

    // ─────────────────────────────────────────────────────────────────

    public CarbonCalculationEntity calculateEmissions(CarbonCalculationEntity c) {
        // Test numarası otomatik artar
        CarbonCalculationEntity last = repository.findTopByUserIdOrderByTestNumberDesc(c.getUserId());
        int nextTest = (last == null) ? 1 : last.getTestNumber() + 1;
        c.setTestNumber(nextTest);

        if ("kurumsal".equalsIgnoreCase(c.getCalculationType())) {
            return calculateCorporate(c);
        } else {
            return calculateIndividual(c);
        }
    }

    public CarbonCalculationEntity getCarbonCalculation(Long userId, Integer testNumber) {
        return repository.findByUserIdAndTestNumber(userId, testNumber);
    }

    // ─── BİREYSEL ────────────────────────────────────────────────────────────────
    private CarbonCalculationEntity calculateIndividual(CarbonCalculationEntity c) {

        // Elektrik: aylık kWh → yıllık
        // Formül: Activity Data (kWh/ay × 12) × EF (kgCO₂/kWh) — GHG Protocol
        double elec = c.getElectricity() * 12 * EF_ELECTRICITY;
        c.setElectricityEmission(round(elec));

        // Doğalgaz: aylık m³ → yıllık
        // Formül: Activity Data (m³/ay × 12) × EF (kgCO₂/m³) — GHG Protocol / DEFRA 2023
        double gas = c.getGas() * 12 * EF_NATURAL_GAS;
        c.setGasEmission(round(gas));

        // Ulaşım: aylık km → yıllık, yakıt türüne göre faktör
        // Kaynak: DEFRA 2023 Conversion Factors — Road transport
        double transportEf;
        switch (c.getTransportType() == null ? "" : c.getTransportType()) {
            case "dizel":         transportEf = EF_CAR_DIESEL;   break;
            case "elektrik":      transportEf = EF_CAR_ELECTRIC; break;
            case "toplu_tasima":  transportEf = EF_PUBLIC_TRANS; break;
            case "yok":           transportEf = 0.0;             break;
            default:              transportEf = EF_CAR_PETROL;   break; // benzin
        }
        double transport = c.getTransport() * 12 * transportEf;
        c.setTransportEmission(round(transport));

        // Uçuş: yıllık km (kullanıcı doğrudan yıllık giriyor)
        // Kaynak: DEFRA 2023 — kısa/orta mesafe, economy, kişi başı
        double flight = c.getFlightKmPerYear() * EF_FLIGHT;
        c.setFlightEmission(round(flight));

        // Kırmızı et: haftalık kg → yıllık
        // Kaynak: IPCC AR6 (2022) Annex III — sığır eti LCA ortalaması
        double diet = c.getRedMeatKgPerWeek() * 52 * EF_RED_MEAT;
        c.setDietEmission(round(diet));

        // Evsel atık: haftalık kg → yıllık
        // Kaynak: DEFRA 2023 — mixed municipal solid waste
        double waste = c.getHouseholdWasteKgPerWeek() * 52 * EF_WASTE;
        c.setWasteEmission(round(waste));

        double totalKg = elec + gas + transport + flight + diet + waste;
        c.setTotalEmissions(round(totalKg));                   // kg CO₂e
        c.setTotalEmissionTCo2e(round(totalKg / 1000));        // ton CO₂e

        // Seviye — Referans: IEA 2023 Türkiye: ~6 tCO₂e/kişi/yıl
        //                     IPCC AR6 küresel ort.: ~4.7 tCO₂e/kişi/yıl
        double ton = totalKg / 1000;
        String level;
        if      (ton < 3)  level = "Düşük";        // küresel ortalamanın altı
        else if (ton < 6)  level = "Orta";          // küresel ile TR arası
        else if (ton < 10) level = "Yüksek";        // TR ortalaması üzeri
        else               level = "Çok Yüksek";
        c.setEmissionLevel(level);

        return repository.save(c);
    }

    // ─── KURUMSAL ─────────────────────────────────────────────────────────────────
    private CarbonCalculationEntity calculateCorporate(CarbonCalculationEntity c) {

        // ── Scope 1: Doğrudan Emisyonlar (GHG Protocol Corporate Standard, Ch.4)
        // Doğalgaz — m³/yıl × kgCO₂/m³ (DEFRA 2023)
        double gasScope1    = c.getFacilityNaturalGasM3() * EF_NATURAL_GAS;
        // Şirket araçları — litre/yıl × kgCO₂/litre (DEFRA 2023)
        double petrolScope1 = c.getCompanyCarPetrolLiters() * EF_PETROL_LITER;
        double dieselScope1 = c.getCompanyCarDieselLiters() * EF_DIESEL_LITER;
        double scope1 = gasScope1 + petrolScope1 + dieselScope1;
        c.setScope1Emission(round(scope1));

        // ── Scope 2: Satın Alınan Elektrik (GHG Protocol Scope 2 Guidance)
        // kWh/yıl × kgCO₂/kWh — IEA 2023 Türkiye grid faktörü
        double scope2 = c.getFacilityElectricityKwh() * EF_ELECTRICITY;
        c.setScope2Emission(round(scope2));

        // ── Scope 3: Dolaylı Emisyonlar (GHG Protocol Corporate Value Chain Standard)
        // Çalışan ulaşımı — km/çalışan/yıl × çalışan sayısı × kgCO₂/km (DEFRA 2023)
        double commute   = c.getEmployeeCommuteKmPerYear() * c.getEmployeeCount() * EF_CAR_PETROL;
        // İş seyahatleri — km/yıl × kgCO₂/km (DEFRA 2023 uçuş faktörü)
        double bizFlight = c.getBusinessFlightKmPerYear() * EF_FLIGHT;
        // Kurumsal atık — kg/yıl × kgCO₂/kg (DEFRA 2023)
        double corpWaste = c.getCorporateWasteKgPerYear() * EF_WASTE;
        double scope3 = commute + bizFlight + corpWaste;
        c.setScope3Emission(round(scope3));

        double totalKg = scope1 + scope2 + scope3;
        c.setTotalEmissions(round(totalKg));
        c.setTotalEmissionTCo2e(round(totalKg / 1000));

        // Seviye — referans: küçük-orta kurum ~100-500 tCO₂e/yıl
        double ton = totalKg / 1000;
        String level;
        if      (ton < 100)  level = "Düşük";
        else if (ton < 500)  level = "Orta";
        else if (ton < 1000) level = "Yüksek";
        else                 level = "Çok Yüksek";
        c.setEmissionLevel(level);

        return repository.save(c);
    }

    private double round(double v) {
        return Math.round(v * 100.0) / 100.0;
    }
    public List<CarbonCalculationEntity> getAllByUserId(Long userId) {
        return repository.findAllByUserIdOrderByTestNumberDesc(userId);
    }
}