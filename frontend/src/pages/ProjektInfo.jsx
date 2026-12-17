import LegalPageLayout from '../components/LegalPageLayout';
import legal from '../config/legal.json';

// Project/methodology background page — explains the reference period,
// climate scenarios, climate variables, and the data/methodology behind the
// portal's raster layers. Content is transcribed directly from the
// stakeholder-reviewed source document (translations/Page_Info_DE_261215_v2._Clean.docx,
// gitignored — see .gitignore) rather than read from it at runtime, so this
// page has no dependency on that file existing. If the source document is
// revised, this page must be updated by hand to match.
//
// The contact email is the one real-world detail on this page, so — like
// Impressum/Datenschutz/Barrierefreiheit — it comes from
// frontend/src/config/legal.json (gitignored; copy legal.example.json to
// legal.json and fill in the real address) rather than being hardcoded here.
export default function ProjektInfo() {
  return (
    <LegalPageLayout title="Projektinformationen">
      <p>
        Diese Seite erläutert den Bezugszeitraum, die Klimaszenarien und die
        Klimavariablen, die in diesem Portal dargestellt werden, sowie die
        Methodik hinter den Klimaprojektionen.
      </p>

      <h2>Bezugszeitraum (1971–2000)</h2>
      <p>
        Der Bezugszeitraum beschreibt das beobachtete Klima der Jahre
        1971–2000 auf Grundlage der HYRAS-DE-Rasterdaten (v6.1) des
        Deutschen Wetterdienstes (
        <a
          href="https://opendata.dwd.de/climate_environment/CDC/grids_germany/daily/hyras_de/"
          target="_blank"
          rel="noopener noreferrer"
        >
          DWD, 2025
        </a>
        ). Er ist die Basis für alle im Portal dargestellten Änderungen: Die
        Auswahl eines „Änderung"-Layers zeigt die Differenz zwischen dem
        jeweiligen Zukunftszeitraum und diesem Bezugszeitraum.
      </p>

      <h2>Szenarien (SSPs)</h2>
      <p>
        Die Szenarien beschreiben mögliche künftige Entwicklungen der
        Treibhausgasemissionen. Sie beruhen auf den Shared Socioeconomic
        Pathways (SSPs) des Sechsten Sachstandsberichts des IPCC (
        <a
          href="https://doi.org/10.1017/9781009157896"
          target="_blank"
          rel="noopener noreferrer"
        >
          IPCC, 2023
        </a>
        ). Ergebnisse werden für die nahe Zukunft (2021–2050) und die ferne
        Zukunft (2071–2100) dargestellt.
      </p>

      <h3>SSP2-4.5 – Mittlerer Weg</h3>
      <p>
        Dieses Szenario beschreibt einen „mittleren Weg": Die heutigen
        gesellschaftlichen, wirtschaftlichen und technologischen Trends
        setzen sich weitgehend fort, und die Klimapolitik macht mäßige, aber
        ungleichmäßige Fortschritte. Die Emissionen bleiben bis zur Mitte des
        Jahrhunderts etwa auf heutigem Niveau und gehen danach langsam
        zurück. Bis zum Ende des Jahrhunderts erreicht die globale Erwärmung
        etwa 2,7 °C gegenüber dem vorindustriellen Niveau. Damit werden die
        Pariser Klimaziele verfehlt, die stärkste Erwärmung wird jedoch
        vermieden.
      </p>

      <h3>SSP3-7.0 – Regionale Rivalität</h3>
      <p>
        In diesem Szenario stellen die Staaten nationale Interessen und
        Sicherheit in den Vordergrund, und die internationale Zusammenarbeit
        beim Klimaschutz bleibt schwach. Die Emissionen steigen im gesamten
        Jahrhundert weiter an. Bis zum Ende des Jahrhunderts erreicht die
        globale Erwärmung etwa 3,6 °C gegenüber dem vorindustriellen Niveau.
        Es handelt sich um ein Szenario mit hohen Emissionen, das die Folgen
        von wenig oder keinem zusätzlichen Klimaschutz zeigt. SSP3-7.0 wird
        in diesem Sinne als realistisches Hochemissions-Referenzszenario
        betrachtet.
      </p>

      <h2>Klimavariablen</h2>
      <p>
        In diesem Portal werden sogenannte bioklimatische Variablen
        dargestellt (BIOCLIM). Bioklimatische Variablen beschreiben das
        Klima anhand von allgemeinen jährlichen Trends, saisonalen
        Schwankungen und extremen bzw. begrenzenden Faktoren, die für das
        Vorkommen von Tier- und Pflanzenarten besonders relevant sind. Sie
        werden vor allem in der Ökologie und Klimafolgenforschung genutzt,
        um die Lebensraumeignung für Tier- und Pflanzenarten zu untersuchen
        und zwischen aktuellen und zukünftigen Klimabedingungen zu
        vergleichen.
      </p>
      <p>
        <em>Wichtig:</em> Das Portal zeigt nur eine Auswahl der
        Projektergebnisse. Eine vollständige Übersicht der berechneten
        Kennwerte ist im Abschnitt „Modellierte Zeiträume und Variablen"
        verfügbar.
      </p>
      <p>
        Die bioklimatischen Variablen stehen für Baden-Württemberg in einer
        Auflösung von 250 m zur Verfügung. Hierdurch können auch
        kleinskalige Klimaeffekte abgebildet, und die Lebensraumeignung für
        Tier- und Pflanzenarten hochauflösend und auf planungsrelevanter
        Skala analysiert werden.
      </p>
      <p>
        Die Karten-Layer zeigen immer den Median aller Modellprojektionen
        (siehe Methodik), sowohl als Absolutwerte als auch als Änderung
        gegenüber dem Bezugszeitraum. Ein Klick auf ein Pixel zeigt die
        Bandbreite der Modellprojektionen an diesem Ort (siehe Bandbreite der
        Klimaprojektionen). Bei den Änderungs-Layern wird zusätzlich die
        Modellübereinstimmung angezeigt: der Anteil der Modelle, deren
        projizierte Änderung in dieselbe Richtung geht wie die Änderung im
        Median. Hohe Werte bedeuten, dass die Modelle in der Richtung der
        Änderung weitgehend übereinstimmen; niedrige Werte zeigen, dass die
        Richtung variabel ist.
      </p>

      <h3>BIO1 – Jahresdurchschnittstemperatur (°C)</h3>
      <p>
        Die mittlere Lufttemperatur über das gesamte Jahr. Sie ist das
        allgemeinste Maß dafür, wie warm ein Ort ist, und fasst die
        Erwärmung im Zeitverlauf am deutlichsten zusammen. Für Gewässer ist
        sie ein guter Näherungswert für langfristige Änderungen der
        Wassertemperatur.
      </p>

      <h3>BIO5 – Höchsttemperatur des wärmsten Monats (°C)</h3>
      <p>
        Das Mittel der täglichen Höchsttemperaturen im wärmsten Monat des
        Jahres, meist Juli oder August. Sie beschreibt die Sommerhitze und
        ist relevant für Hitzestress, Sauerstoffmangel und die oberen
        Temperaturgrenzen von kälteliebenden Arten wie Forelle und Äsche.
      </p>

      <h3>BIO6 – Tiefsttemperatur des kältesten Monats (°C)</h3>
      <p>
        Das Mittel der täglichen Tiefsttemperaturen im kältesten Monat des
        Jahres, meist Januar. Sie beschreibt die Winterkälte und ist
        relevant für Eisbedeckung, Überwinterungsbedingungen und die Frage,
        ob sich Warmwasserarten etablieren können.
      </p>

      <h3>BIO12 – Jahresniederschlag (mm)</h3>
      <p>
        Der gesamte Niederschlag eines Jahres, einschließlich Regen und
        Schnee. Der Niederschlag speist die Flüsse, Bäche, Seen und das
        Grundwasser Baden-Württembergs und ist daher ein zentraler Indikator
        dafür, auf wie viel Wasser die Ökosysteme der Region zählen können.
      </p>

      <h2>Methodik</h2>

      <h3>Daten</h3>
      <p>
        Die Projektionen beruhen auf 25 globalen Klimamodellen aus CMIP6 (
        <a
          href="https://doi.org/10.5194/gmd-9-1937-2016"
          target="_blank"
          rel="noopener noreferrer"
        >
          Eyring et al., 2016
        </a>
        ), die im Datensatz NASA NEX-GDDP-CMIP6 verfügbar sind (
        <a
          href="https://doi.org/10.1038/s41597-022-01393-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          Thrasher et al., 2022
        </a>
        ). Dieser liefert tägliche Temperatur- und Niederschlagswerte mit
        einer Auflösung von 0,25° (etwa 19 × 28 km auf der geografischen
        Breite Baden-Württembergs). Das beobachtete Klima stammt aus den
        HYRAS-DE-Rasterdaten des Deutschen Wetterdienstes (
        <a
          href="https://opendata.dwd.de/climate_environment/CDC/grids_germany/daily/hyras_de/"
          target="_blank"
          rel="noopener noreferrer"
        >
          DWD, 2025
        </a>
        ) mit 1 km Auflösung.
      </p>

      <h3>Szenarien</h3>
      <p>
        Jedes Klimamodell liefert eine historische Simulation bis 2014 und
        ab 2015 Projektionen für mehrere Emissionsszenarien, die Shared
        Socioeconomic Pathways (SSPs) des Sechsten Sachstandsberichts des
        IPCC (
        <a
          href="https://doi.org/10.1017/9781009157896"
          target="_blank"
          rel="noopener noreferrer"
        >
          IPCC, 2023
        </a>
        ). Vier Szenarien wurden verarbeitet (SSP1-2.6, SSP2-4.5, SSP3-7.0
        und SSP5-8.5); das Portal zeigt zwei davon: SSP2-4.5, einen
        mittleren Entwicklungspfad, und SSP3-7.0, einen Pfad mit hohen
        Emissionen. Der Bezugszeitraum (1971–2000) stammt aus den
        historischen Simulationen und ist daher für alle Szenarien
        identisch. Die Szenarien unterscheiden sich erst ab 2015.
      </p>

      <h3>Bias-Korrektur</h3>
      <p>
        Systematische Fehler der Klimamodelle wurden anhand von HYRAS-DE mit
        1 km Auflösung korrigiert, getrennt für jede Gitterzelle und jeden
        Kalendermonat. Verwendet wurde das Verfahren Quantile Delta Mapping (
        <a
          href="https://doi.org/10.1175/JCLI-D-14-00754.1"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cannon et al., 2015
        </a>
        ). Es passt die gesamte Verteilung der Tageswerte an die
        Beobachtungen des Zeitraums 1971–2014 an und erhält dabei die
        Klimaänderung, die jedes Modell für die Zukunft projiziert.
      </p>

      <h3>Statistische Regionalisierung auf 250 m</h3>
      <p>
        Um lokale Klimaunterschiede, insbesondere reliefbedingte,
        abzubilden, wurde aus den Beobachtungen mithilfe der Geländehöhe und
        weiterer Landschaftsprädiktoren eine Klimatologie mit 250 m
        Auflösung abgeleitet. Die bias-korrigierten Modelldaten wurden
        anschließend auf dieses 250 m-Raster übertragen. Bei der Temperatur
        wird die Änderung jedes Modells zur beobachteten Klimatologie
        addiert, beim Niederschlag wird sie als Verhältnis angewendet. Die
        Berechnung in 250 m Auflösung ist eine signifikante Verbesserung
        gegenüber bestehenden Datensätzen mit maximal etwa 1 km Auflösung
        (30 Bogensekunden; bspw.{' '}
        <a
          href="https://doi.org/10.1002/joc.5086"
          target="_blank"
          rel="noopener noreferrer"
        >
          Fick &amp; Hijmans, 2017
        </a>
        ;{' '}
        <a
          href="https://doi.org/10.5194/essd-14-5573-2022"
          target="_blank"
          rel="noopener noreferrer"
        >
          Brun et al., 2022
        </a>
        ).
      </p>

      <h3>Modellierte Zeiträume und Variablen</h3>
      <p>
        Die bioklimatischen Variablen wurden für jedes Modell aus den
        regionalisierten Daten nach den Standarddefinitionen von BIOCLIM
        berechnet. Ergebnisse liegen für den Bezugszeitraum (1971–2000) und
        zwei Zukunftszeiträume vor: die nahe Zukunft (2021–2050) und die
        ferne Zukunft (2071–2100).
      </p>
      <p>
        Das Portal zeigt eine Auswahl der Ergebnisse. Berechnet wurden alle
        19 bioklimatischen Variablen sowie eine Reihe von Klimaindizes:
      </p>
      <ul>
        <li>
          <strong>Temperaturindizes:</strong> Sommertage, Heiße Tage,
          Frosttage, Eistage, Tropennächte, Länge der Vegetationsperiode,
          frostfreie Periode, warme Tage (TX90p: Tage, an denen die
          Höchsttemperatur über dem 90. Perzentil des Bezugszeitraums
          1971–2000 liegt) und kalte Nächte (TN10p: Tage, an denen die
          Tiefsttemperatur unter dem 10. Perzentil des Bezugszeitraums
          liegt).
        </li>
        <li>
          <strong>Niederschlagsindizes:</strong> Niederschlagstage, Tage mit
          Starkniederschlag und mit sehr starkem Niederschlag,
          Jahresniederschlag, maximaler Tagesniederschlag und Niederschlag
          an sehr nassen Tagen (R95p: Niederschlagssumme der Tage, die das
          95. Perzentil der Niederschlagstage im Bezugszeitraum
          überschreiten).
        </li>
      </ul>
      <p>
        Alle bioklimatischen Variablen und Indizes sind für alle vier
        Szenarien auf Anfrage bei der Fischereiforschungsstelle
        Baden-Württemberg erhältlich.
      </p>

      <h2>Bandbreite der Klimaprojektionen</h2>
      <p>
        Kein einzelnes Klimamodell kann die Zukunft exakt vorhersagen. Jedes
        Modell bildet die Vorgänge im Klimasystem – etwa Wolkenbildung,
        Niederschlag oder den Austausch mit der Landoberfläche – etwas
        anders ab und kommt deshalb unter demselben Szenario zu leicht
        unterschiedlichen Ergebnissen. Deshalb werden die Projektionen
        mehrerer Modelle gemeinsam ausgewertet. Die 25 globalen
        Klimamodelle wurden gleich gewichtet kombiniert. Die Karten zeigen
        immer den Median aller 25 Modelle. Per Klick auf ein Pixel lassen
        sich zusätzlich das 17.–83. Perzentil (der Bereich, den der IPCC
        üblicherweise als „wahrscheinlich" bezeichnet) und das breitere
        5.–95. Perzentil, das 90 % der Modellprojektionen umfasst, anzeigen;
        bei den Änderungs-Layern außerdem die Modellübereinstimmung. Die
        Modellübereinstimmung ist der Anteil der Modelle, deren projizierte
        Änderung dasselbe Vorzeichen hat wie die Änderung im Median. Liegen
        die Modelle eng beieinander und stimmen sie in der Richtung der
        Änderung überein, ist das Ergebnis robust; weichen sie stark
        voneinander ab, ist die künftige Entwicklung an diesem Ort
        unsicherer.
      </p>

      <h2>Förderung</h2>
      <p>
        Das Projekt KliMP wird vom Ministerium für Ländlichen Raum,
        Landwirtschaft und Heimat Baden-Württemberg (MLR) im Rahmen des
        Klima-Maßnahmen-Registers (KMR) des Landes Baden-Württemberg
        finanziert. Wir danken dem Ministerium für die Förderung und seinen
        Einsatz für Klimaschutz und Klimawandelanpassung.
      </p>

      <h2>Kontakt</h2>
      <p>
        Fragen, Anregungen und Rückmeldungen zum Portal sowie Datenanfragen
        richten Sie bitte an:{' '}
        <a href={`mailto:${legal.projektinfo.kontaktEmail}`}>
          {legal.projektinfo.kontaktEmail}
        </a>
      </p>

      <h2>Literatur</h2>
      <p className="text-sm">
        Brun, P., Zimmermann, N. E., Hari, C., Pellissier, L., &amp; Karger,
        D. N. Global climate-related predictors at kilometer resolution for
        the past and future. ESSD 2022 14(12), 5573-5603.{' '}
        <a
          href="https://doi.org/10.5194/essd-14-5573-2022"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://doi.org/10.5194/essd-14-5573-2022
        </a>
      </p>
      <p className="text-sm">
        Cannon, A. J., Sobie, S. R. &amp; Murdock, T. Q. (2015). Bias
        correction of GCM precipitation by quantile mapping: How well do
        methods preserve changes in quantiles and extremes?{' '}
        <em>Journal of Climate</em>, 28(17), 6938–6959.{' '}
        <a
          href="https://doi.org/10.1175/JCLI-D-14-00754.1"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://doi.org/10.1175/JCLI-D-14-00754.1
        </a>
      </p>
      <p className="text-sm">
        Deutscher Wetterdienst (DWD) (2025). HYRAS-DE – Hydrometeorologische
        Rasterdaten für Deutschland: Niederschlag (HYRAS-DE-PR) sowie
        Tagesmittel, Tagesmaximum und Tagesminimum der Lufttemperatur
        (HYRAS-DE-TAS, -TASMAX, -TASMIN), Version v6.1. Climate Data Center
        (CDC).{' '}
        <a
          href="https://opendata.dwd.de/climate_environment/CDC/grids_germany/daily/hyras_de/"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://opendata.dwd.de/climate_environment/CDC/grids_germany/daily/hyras_de/
        </a>
      </p>
      <p className="text-sm">
        Eyring, V., Bony, S., Meehl, G. A., Senior, C. A., Stevens, B.,
        Stouffer, R. J. &amp; Taylor, K. E. (2016). Overview of the Coupled
        Model Intercomparison Project Phase 6 (CMIP6) experimental design
        and organization. <em>Geoscientific Model Development</em>, 9(5),
        1937–1958.{' '}
        <a
          href="https://doi.org/10.5194/gmd-9-1937-2016"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://doi.org/10.5194/gmd-9-1937-2016
        </a>
      </p>
      <p className="text-sm">
        Fick, S. E. &amp; Hijmans, R. J. (2017). WorldClim 2: new 1-km
        spatial resolution climate surfaces for global land areas.{' '}
        <em>International Journal of Climatology</em>, 37(12), 4302–4315.{' '}
        <a
          href="https://doi.org/10.1002/joc.5086"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://doi.org/10.1002/joc.5086
        </a>
      </p>
      <p className="text-sm">
        Intergovernmental Panel on Climate Change (IPCC) (2023).{' '}
        <em>
          Climate Change 2021 – The Physical Science Basis: Working Group I
          Contribution to the Sixth Assessment Report of the
          Intergovernmental Panel on Climate Change
        </em>
        . Cambridge: Cambridge University Press.{' '}
        <a
          href="https://doi.org/10.1017/9781009157896"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://doi.org/10.1017/9781009157896
        </a>
      </p>
      <p className="text-sm">
        Thrasher, B., Wang, W., Michaelis, A., Melton, F., Lee, T. &amp;
        Nemani, R. (2022). NASA Global Daily Downscaled Projections, CMIP6.{' '}
        <em>Scientific Data</em>, 9, 262.{' '}
        <a
          href="https://doi.org/10.1038/s41597-022-01393-4"
          target="_blank"
          rel="noopener noreferrer"
        >
          https://doi.org/10.1038/s41597-022-01393-4
        </a>
      </p>
    </LegalPageLayout>
  );
}
