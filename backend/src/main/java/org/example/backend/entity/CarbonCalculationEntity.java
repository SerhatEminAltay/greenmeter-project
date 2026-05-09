package org.example.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class CarbonCalculationEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long userId;
    private Integer testNumber;
    private String calculationType; // "bireysel" | "kurumsal"
    private LocalDateTime createdAt;

    // ─── BİREYSEL ALANLAR ────────────────────────────────────────────────────────

    private double electricity;           // kWh/ay
    private double gas;                   // m³/ay
    private double transport;             // km/ay
    private String transportType;         // "benzin" | "dizel" | "elektrik" | "toplu_tasima" | "yok"
    private double flightKmPerYear;       // km/yıl
    private double redMeatKgPerWeek;      // kg/hafta
    private double householdWasteKgPerWeek; // kg/hafta

    // ─── KURUMSAL ALANLAR (GHG Protocol Scope 1 / 2 / 3) ────────────────────────

    private double facilityNaturalGasM3;      // Scope 1 — m³/yıl
    private double companyCarPetrolLiters;    // Scope 1 — litre/yıl
    private double companyCarDieselLiters;    // Scope 1 — litre/yıl
    private double facilityElectricityKwh;    // Scope 2 — kWh/yıl
    private int    employeeCount;             // Scope 3
    private double employeeCommuteKmPerYear;  // Scope 3 — km/çalışan/yıl
    private double businessFlightKmPerYear;   // Scope 3 — km/yıl
    private double corporateWasteKgPerYear;   // Scope 3 — kg/yıl

    // ─── SONUÇ ALANLARI ──────────────────────────────────────────────────────────

    // Bireysel kırılım
    private double electricityEmission;
    private double gasEmission;
    private double transportEmission;
    private double flightEmission;
    private double dietEmission;
    private double wasteEmission;

    // Kurumsal kırılım
    private double scope1Emission;
    private double scope2Emission;
    private double scope3Emission;

    private double totalEmissions;        // kg CO₂e (eski alan, korundu)
    private double totalEmissionTCo2e;    // ton CO₂e/yıl
    private String emissionLevel;         // "Düşük" / "Orta" / "Yüksek" / "Çok Yüksek"

    // ─── GETTER & SETTER ─────────────────────────────────────────────────────────

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Integer getTestNumber() { return testNumber; }
    public void setTestNumber(Integer testNumber) { this.testNumber = testNumber; }

    public String getCalculationType() { return calculationType; }
    public void setCalculationType(String calculationType) { this.calculationType = calculationType; }

    @PrePersist
    protected void onCreate() { this.createdAt = LocalDateTime.now(); }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public double getElectricity() { return electricity; }
    public void setElectricity(double electricity) { this.electricity = electricity; }

    public double getGas() { return gas; }
    public void setGas(double gas) { this.gas = gas; }

    public double getTransport() { return transport; }
    public void setTransport(double transport) { this.transport = transport; }

    public String getTransportType() { return transportType; }
    public void setTransportType(String transportType) { this.transportType = transportType; }

    public double getFlightKmPerYear() { return flightKmPerYear; }
    public void setFlightKmPerYear(double flightKmPerYear) { this.flightKmPerYear = flightKmPerYear; }

    public double getRedMeatKgPerWeek() { return redMeatKgPerWeek; }
    public void setRedMeatKgPerWeek(double redMeatKgPerWeek) { this.redMeatKgPerWeek = redMeatKgPerWeek; }

    public double getHouseholdWasteKgPerWeek() { return householdWasteKgPerWeek; }
    public void setHouseholdWasteKgPerWeek(double v) { this.householdWasteKgPerWeek = v; }

    public double getFacilityNaturalGasM3() { return facilityNaturalGasM3; }
    public void setFacilityNaturalGasM3(double v) { this.facilityNaturalGasM3 = v; }

    public double getCompanyCarPetrolLiters() { return companyCarPetrolLiters; }
    public void setCompanyCarPetrolLiters(double v) { this.companyCarPetrolLiters = v; }

    public double getCompanyCarDieselLiters() { return companyCarDieselLiters; }
    public void setCompanyCarDieselLiters(double v) { this.companyCarDieselLiters = v; }

    public double getFacilityElectricityKwh() { return facilityElectricityKwh; }
    public void setFacilityElectricityKwh(double v) { this.facilityElectricityKwh = v; }

    public int getEmployeeCount() { return employeeCount; }
    public void setEmployeeCount(int v) { this.employeeCount = v; }

    public double getEmployeeCommuteKmPerYear() { return employeeCommuteKmPerYear; }
    public void setEmployeeCommuteKmPerYear(double v) { this.employeeCommuteKmPerYear = v; }

    public double getBusinessFlightKmPerYear() { return businessFlightKmPerYear; }
    public void setBusinessFlightKmPerYear(double v) { this.businessFlightKmPerYear = v; }

    public double getCorporateWasteKgPerYear() { return corporateWasteKgPerYear; }
    public void setCorporateWasteKgPerYear(double v) { this.corporateWasteKgPerYear = v; }

    public double getElectricityEmission() { return electricityEmission; }
    public void setElectricityEmission(double v) { this.electricityEmission = v; }

    public double getGasEmission() { return gasEmission; }
    public void setGasEmission(double v) { this.gasEmission = v; }

    public double getTransportEmission() { return transportEmission; }
    public void setTransportEmission(double v) { this.transportEmission = v; }

    public double getFlightEmission() { return flightEmission; }
    public void setFlightEmission(double v) { this.flightEmission = v; }

    public double getDietEmission() { return dietEmission; }
    public void setDietEmission(double v) { this.dietEmission = v; }

    public double getWasteEmission() { return wasteEmission; }
    public void setWasteEmission(double v) { this.wasteEmission = v; }

    public double getScope1Emission() { return scope1Emission; }
    public void setScope1Emission(double v) { this.scope1Emission = v; }

    public double getScope2Emission() { return scope2Emission; }
    public void setScope2Emission(double v) { this.scope2Emission = v; }

    public double getScope3Emission() { return scope3Emission; }
    public void setScope3Emission(double v) { this.scope3Emission = v; }

    public double getTotalEmissions() { return totalEmissions; }
    public void setTotalEmissions(double totalEmissions) { this.totalEmissions = totalEmissions; }

    public double getTotalEmissionTCo2e() { return totalEmissionTCo2e; }
    public void setTotalEmissionTCo2e(double v) { this.totalEmissionTCo2e = v; }

    public String getEmissionLevel() { return emissionLevel; }
    public void setEmissionLevel(String emissionLevel) { this.emissionLevel = emissionLevel; }
}