import { LegDetails } from "./LegDetails";
import { DepartureStationInfo } from "./DepartureStationInfo";
import { MileageTimeDetails } from "./MileageTimeDetails";

/**
 * terminalEquipmentDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TerminalEquipmentDetails1 {
    /** legDetails */
    legDetails?: LegDetails;
    /** departureStationInfo */
    departureStationInfo?: DepartureStationInfo;
    /** arrivalStationInfo */
    arrivalStationInfo?: DepartureStationInfo;
    /** mileageTimeDetails */
    mileageTimeDetails?: MileageTimeDetails;
}
