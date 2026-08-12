import { SeatAssignment1 } from "./SeatAssignment1";
import { ServiceDefinitionRef1 } from "./ServiceDefinitionRef1";

/**
 * ServiceAssociations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ServiceAssociations1 {
    /** ID_Type|xs:token */
    PaxJourneyRefID?: Array<string>;
    /** SeatAssignment */
    SeatAssignment?: SeatAssignment1;
    /** ServiceDefinitionRef */
    ServiceDefinitionRef?: ServiceDefinitionRef1;
}
