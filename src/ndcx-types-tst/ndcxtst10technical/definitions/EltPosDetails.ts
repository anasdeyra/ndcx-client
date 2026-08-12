import { PointOfSaleInformationType } from "./PointOfSaleInformationType";
import { SbrUserIdentification } from "./SbrUserIdentification";
import { SbrSystemDetails1 } from "./SbrSystemDetails1";
import { SbrPreferences } from "./SbrPreferences";
import { AgentId } from "./AgentId";
import { PointOfSaleDate } from "./PointOfSaleDate";

/**
 * eltPosDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface EltPosDetails {
    /** pointOfSaleInformationType */
    pointOfSaleInformationType?: PointOfSaleInformationType;
    /** sbrUserIdentification */
    sbrUserIdentification?: SbrUserIdentification;
    /** sbrSystemDetails */
    sbrSystemDetails?: SbrSystemDetails1;
    /** sbrPreferences */
    sbrPreferences?: SbrPreferences;
    /** agentId */
    agentId?: AgentId;
    /** pointOfSaleDate */
    pointOfSaleDate?: PointOfSaleDate;
}
