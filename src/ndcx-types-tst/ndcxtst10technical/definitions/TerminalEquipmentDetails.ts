import { LegDetails } from "./LegDetails";
import { DepartureStationInfo } from "./DepartureStationInfo";
import { MileageTimeDetails } from "./MileageTimeDetails";
import { FacilitiesInformation } from "./FacilitiesInformation";

/**
 * terminalEquipmentDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TerminalEquipmentDetails {
    /** legDetails */
    legDetails?: LegDetails;
    /** departureStationInfo */
    departureStationInfo?: DepartureStationInfo;
    /** arrivalStationInfo */
    arrivalStationInfo?: DepartureStationInfo;
    /** mileageTimeDetails */
    mileageTimeDetails?: MileageTimeDetails;
    /** facilitiesInformation[] */
    facilitiesInformation?: Array<FacilitiesInformation>;
}
