import { InsuranceTravelerDetails } from "./InsuranceTravelerDetails";
import { TravelerPerpaxDetails } from "./TravelerPerpaxDetails";

/**
 * insuranceName
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface InsuranceName {
    /** insuranceTravelerDetails */
    insuranceTravelerDetails?: InsuranceTravelerDetails;
    /** travelerPerpaxDetails[] */
    travelerPerpaxDetails?: Array<TravelerPerpaxDetails>;
}
