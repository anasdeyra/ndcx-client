import { AirlineFrequentTraveler } from "./AirlineFrequentTraveler";
import { AllianceFrequentTraveler } from "./AllianceFrequentTraveler";

/**
 * frequentTravellerInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FrequentTravellerInfo1 {
    /** airlineFrequentTraveler */
    airlineFrequentTraveler?: AirlineFrequentTraveler;
    /** allianceFrequentTraveler */
    allianceFrequentTraveler?: AllianceFrequentTraveler;
}
