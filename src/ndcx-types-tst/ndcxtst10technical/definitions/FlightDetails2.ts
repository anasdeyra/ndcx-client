import { FlightInformation1 } from "./FlightInformation1";
import { AvlInfo2 } from "./AvlInfo2";
import { TechnicalStop1 } from "./TechnicalStop1";
import { CommercialAgreement1 } from "./CommercialAgreement1";
import { AddInfo1 } from "./AddInfo1";
import { FlightCharacteristics } from "./FlightCharacteristics";
import { FlightServices } from "./FlightServices";
import { MealServices } from "./MealServices";
import { FlightRef } from "./FlightRef";
import { ReferenceCarbonEmission } from "./ReferenceCarbonEmission";

/** flightDetails */
export interface FlightDetails2 {
    /** flightInformation */
    flightInformation?: FlightInformation1;
    /** avlInfo[] */
    avlInfo?: Array<AvlInfo2>;
    /** technicalStop[] */
    technicalStop?: Array<TechnicalStop1>;
    /** commercialAgreement */
    commercialAgreement?: CommercialAgreement1;
    /** addInfo */
    addInfo?: AddInfo1;
    /** flightCharacteristics */
    flightCharacteristics?: FlightCharacteristics;
    /** flightServices[] */
    flightServices?: Array<FlightServices>;
    /** mealServices */
    mealServices?: MealServices;
    /** flightRef */
    flightRef?: FlightRef;
    /** estimatedCarbonEmission */
    estimatedCarbonEmission?: ReferenceCarbonEmission;
}
