// Published and in-press work only. Source: CV v18 (2026-11-15).
// Manuscripts under review are not listed on the site.
// type: 'Journal Article' | 'Conference Paper'
export const publications = [
  {
    type: 'Journal Article',
    authors: 'Cong, Z., Waleed, M., Ullah, S., Tahir, F., & Al-Ghamdi, S. G.',
    year: '2026',
    title: 'A cloud-based Geo-AI framework for automated high-resolution flood mapping with explainable machine learning',
    venue: 'Scientific Reports',
    details: '16, 37200',
    doi: '10.1038/s41598-026-65865-y',
    // Abstract copied verbatim from the published PDF (2026-12-11); ligature glyphs and line-break hyphens repaired.
    abstract: 'Rapid flood mapping is critical for emergency response, but operational workflows often depend on manual training-label generation and have limited multisource integration and interpretability. Here we present a hybrid cloud-local geospatial artificial intelligence (Geo-AI) framework that combines multisource data processing in Google Earth Engine with local machine-learning benchmarking and interpretation. The framework derives high-confidence flooded and non-flooded training samples from Sentinel-1 time-series statistics using a conservative Z-score threshold of ≤ −3.5, enabling supervised learning without manual annotation. Applied to the 2022 Pakistan floods, the workflow compared 17 algorithms. LightGBM ranked first according to the composite normalized score, whereas random forest, extra trees and gradient boosting showed comparable classification performance with different precision-recall and timing trade-offs. SHAP-based attribution identified radar backscatter, shortwave infrared reflectance, the Normalized Difference Water Index and elevation as dominant predictors. Product-level spatial inter-comparison with an external Sentinel-1 flood product showed agreement over major floodplain features and identified discrepancies. The study demonstrates an integrated and interpretable workflow for event-specific flood mapping, while further evaluation across regions and of end-to-end operational latency is required.',
    // Figure 8 from the authors' final figure files (second-round submission), resized only. Article is open access, CC BY 4.0 [to verify on the article page].
    // Home highlight: first page of the open-access typeset PDF. IF from nature.com/srep/about, checked 2026-12-11.
    cover: '/publications/scirep-2026/cover.jpg', page1: '/publications/scirep-2026/page1.jpg', impact: 'Impact Factor 4.9 (2025)',
    figure: { src: '/publications/scirep-2026/figure.jpg', credit: 'Figure 8 from Cong, Z., et al. (2026), Scientific Reports 16, 37200, CC BY 4.0.' },
  },
  {
    type: 'Journal Article',
    authors: 'Cong, Z., Waleed, M., Tahir, F., & Al-Ghamdi, S. G.',
    year: '2027', // full citation from the user, 2026-12-11
    title: 'Adaptive green infrastructure planning under arid flash-flood regimes: Evidence from Riyadh, Saudi Arabia',
    venue: 'Landscape and Urban Planning',
    details: '279, 105844',
    project: ['Riyadh Flood Susceptibility', '/projects/riyadh-flood/'], // related project page (user 2026-12-10)
    doi: '10.1016/j.landurbplan.2026.105844',
    // Abstract pasted by the user (2026-12-11), verbatim.
    abstract: 'Green infrastructure (GI) can reduce urban runoff, but its performance boundaries remain poorly specified in arid cities exposed to short, intense flash floods. We developed a hydrodynamic and explainable artificial intelligence (Hydro-XAI) workflow for four urban watersheds in Riyadh, Saudi Arabia. The workflow combines rain-on-grid simulation, machine learning, and model explanation to report flood-susceptibility scores on a 10 m grid and interpret hydrotopographic and landscape signals. News-derived occurrence evidence provided a plausibility check of the scenario-based flood reference; hydraulic-cell grouping, buffered spatial-block validation, and cross-watershed transfer tested generalizability. Watershed-specific models achieved internal mean area under the receiver operating characteristic curve (AUC) values of 0.94–0.98. Buffered spatial validation showed watershed-dependent sensitivity to spatial separation, while W3 retained the strongest performance (AUC = 0.97; F1 score = 0.92). Cross-watershed ranking remained stronger than threshold-dependent classification: the W2-trained model generalized best, whereas W3 was the most predictable target. Feature-subset ablation found that hydrotopographic features retained near-full performance, while landscape-configuration features were weaker but informative. Shapley additive explanations (SHAP) identified low terrain position, wadi proximity, gentle slopes, and lower elevation as dominant signals; in W3, connected green space was associated with higher susceptibility mainly where it coincided with low terrain and wadi proximity. Hydraulic diagnostics explained this conditional association as a storage–conveyance response: vegetation roughness redistributed depth, velocity, storage, peak timing, and downstream discharge, while all tested green surfaces generated modeled runoff after initial abstraction during the design storm. The planning synthesis translated these distinctions into watershed-scale candidate settings for conveyance preservation, floodable detention and erosion control, blue-green-gray retrofit, and retention- or infiltration-oriented GI.',
    // Figure 10 from the authors' own proof-stage file (Round3/Figure10_proof, 2026-11-22), resized only. Elsevier author reuse; check against the published version.
    // Cover from sciencedirect.com (journal page); IF from the same page, checked 2026-12-11. Article is open access (CC license).
    cover: '/publications/lup-2027/cover.jpg', page1: '/publications/lup-2027/page1.jpg', impact: 'Impact Factor 11.5',
    figure: { src: '/publications/lup-2027/figure.jpg', credit: 'Figure 10 from Cong, Z., et al. (2027), Landscape and Urban Planning 279, 105844.' },
  },
  {
    type: 'Conference Paper',
    authors: 'Cong, Z., Waleed, M., Tahir, F., & Al-Ghamdi, S. G.',
    year: '2026',
    title: 'Flood susceptibility mapping using machine learning: Spatial risk assessment and implications for the Green Riyadh Project',
    project: ['Riyadh Flood Susceptibility', '/projects/riyadh-flood/'], // related project page (user 2026-12-10)
    venue: 'IOP Conference Series: Earth and Environmental Science',
    details: '1615, 012066',
    doi: '10.1088/1755-1315/1615/1/012066',
    // Abstract copied verbatim from the published PDF (2026-12-11); ligature glyphs and line-break hyphens repaired.
    abstract: 'Flash flooding presents a critical challenge for sustainable development in arid cities such as Riyadh, where rapid urbanization and complex geomorphology exacerbate hydrological risks. This study integrates high-resolution remote sensing, geospatial analysis, and machine learning (Light Gradient Boosting Machine, LGBM) to produce a 30-meter flood susceptibility map for Riyadh, complemented by spatial analysis of vegetation distribution using NDVI clustering. The results indicate that the overall flood risk in the studied sub-catchment is low, but highly concentrated in low-lying drainage corridors, especially along the Wadi Hanifa watershed. Notably, spatial overlap between green infrastructure clusters and flood-prone zones is observed, suggesting that green spaces are often situated in hydrologically sensitive areas. A detailed assessment of three major urban parks under construction as part of the Green Riyadh Project—King Salman Park, Wadi Hanifa Park, and Al-Uruba Park—reveals substantial variability in flood risk, primarily governed by local topography and hydrological connectivity. These findings highlight the necessity of integrating targeted green infrastructure planning with flood risk management and underscore the importance of adaptive, data-driven approaches for future urban resilience in arid environments.',
    // Last figure of the open-access PDF (p. 8), unchanged. CC BY 4.0 (checked 2026-12-11).
    // Cover from iopscience.iop.org (journal page); first page of the open-access PDF. Proceedings series, no impact factor.
    cover: '/publications/iop-2026/cover.jpg', page1: '/publications/iop-2026/page1.jpg',
    figure: { src: '/publications/iop-2026/figure.jpg', credit: 'Figure 1 from Cong, Z., et al. (2026), IOP Conf. Ser.: Earth Environ. Sci. 1615, 012066, CC BY 4.0.' },
  },
  {
    type: 'Journal Article',
    authors: 'Qiu, Y., Cong, Z., Opiniano, K. N., Qiao, X., & Chen, Z.',
    year: '2023',
    title: 'Landscape architecture professional knowledge abstraction: Accessing, applying and disseminating',
    venue: 'Land',
    details: '12(11), 2061',
    doi: '10.3390/land12112061',
    // Abstract copied verbatim from the published PDF (2026-12-11); ligature glyphs and line-break hyphens repaired.
    abstract: 'Rigorous abstract knowledge, such as academic knowledge, is vital to a profession’s resilience against other modern professional competition. In the field of landscape architecture, a growing number of concerns about a lack of rigorous knowledge have been observed, which may jeopardise the jurisdiction of its professional practice. A study was conducted that collected behaviours and attitudes from various members of the American Society of Landscape Architects (ASLA) regarding how they accessed, disseminated, and applied knowledge in practice. Their responses concerning the knowledge were analysed by dividing and ranking the options according to the degree of knowledge abstraction. Knowledge abstraction refers to theories and commonplace best practices that are established within a profession through shared knowledge, experience, and research. The results showed that (1) most practitioners tended to access new knowledge through tacit experience, which is indicative of a lower level of abstraction in their practice; (2) design decisions were based less on higher and rigorously abstracted knowledge such as research findings and, in circumstances where it was deployed in the design process, such knowledge was seldom used to guide design independently; (3) the majority of practitioners rarely share knowledge through high-abstracted publications; and (4) compared with accessing relatively diverse levels of knowledge abstraction, practitioners were less resourceful in knowledge application and even less in dissemination. The knowledge acquired, used and circulated in the workplace of landscape architects—as indicated by this survey—is still not comprehensively abstracted to a rigorous level, which may provide an insight into the concerns of practitioners regarding this profession’s breadth of knowledge and jurisdiction.',
    // Figure 1 from the MDPI article page, resized only. CC BY 4.0 (checked 2026-12-11).
    // Cover of Land 12(11) from mdpi.com; first page of the open-access PDF; IF from mdpi.com/journal/land, checked 2026-12-11.
    cover: '/publications/land-2023/cover.jpg', page1: '/publications/land-2023/page1.jpg', impact: 'Impact Factor 3.5',
    figure: { src: '/publications/land-2023/figure.jpg', credit: 'Figure 1 from Qiu, Y., Cong, Z., et al. (2023), Land 12(11), 2061. CC BY 4.0.' },
  },
];

// Newest first everywhere (user 2026-12-11: the 2027 paper goes first). Stable sort keeps entry order within a year.
publications.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
