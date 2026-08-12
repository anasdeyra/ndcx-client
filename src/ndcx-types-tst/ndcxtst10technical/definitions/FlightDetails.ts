import { FlightInformation } from "./FlightInformation";
import { AvlInfo } from "./AvlInfo";
import { TechnicalStop } from "./TechnicalStop";
import { CommercialAgreement } from "./CommercialAgreement";
import { AddInfo } from "./AddInfo";
import { TerminalEquipmentDetails } from "./TerminalEquipmentDetails";
import { ReservationInfo } from "./ReservationInfo";
import { PriceToBeat } from "./PriceToBeat";

/** flightDetails */
export interface FlightDetails {
    /** flightInformation */
    flightInformation?: FlightInformation;
    /** avlInfo[] */
    avlInfo?: Array<AvlInfo>;
    /** technicalStop[] */
    technicalStop?: Array<TechnicalStop>;
    /** commercialAgreement */
    commercialAgreement?: CommercialAgreement;
    /** addInfo */
    addInfo?: AddInfo;
    /** terminalEquipmentDetails[] */
    terminalEquipmentDetails?: Array<TerminalEquipmentDetails>;
    /** reservationInfo */
    reservationInfo?: ReservationInfo;
    /** priceToBeat */
    priceToBeat?: PriceToBeat;
}
