import { ServiceBundle1 } from "./ServiceBundle1";

/**
 * ServiceDefinitionAssociation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface ServiceDefinitionAssociation1 {
    /** ID_Type|xs:token */
    BaggageAllowanceRefID?: string;
    /** ID_Type|xs:token */
    SeatProfileRefID?: string;
    /** ServiceBundle */
    ServiceBundle?: ServiceBundle1;
}
