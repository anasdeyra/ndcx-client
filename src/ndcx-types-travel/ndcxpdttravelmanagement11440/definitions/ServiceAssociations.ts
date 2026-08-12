import { SeatAssignment } from "./SeatAssignment";
import { ServiceDefinitionRef } from "./ServiceDefinitionRef";

/**
 * ServiceAssociations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface ServiceAssociations {
    /** ID_Type|xs:token */
    PaxJourneyRefID?: Array<string>;
    /** SeatAssignment */
    SeatAssignment?: SeatAssignment;
    /** ServiceDefinitionRef */
    ServiceDefinitionRef?: ServiceDefinitionRef;
}
