import { ServiceAssociations1 } from "./ServiceAssociations1";
import { SettlementInfo } from "./SettlementInfo";

/**
 * Service
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Service7 {
    /** ID_Type|xs:token */
    ServiceID?: string;
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** ID_Type|xs:token */
    ServiceRefID?: string;
    /** ServiceAssociations */
    ServiceAssociations?: ServiceAssociations1;
    /** SettlementInfo */
    SettlementInfo?: SettlementInfo;
}
