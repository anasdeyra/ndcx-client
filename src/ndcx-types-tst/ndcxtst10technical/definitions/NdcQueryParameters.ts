import { NdcMarker } from "./NdcMarker";
import { NdcSpecialParameters } from "./NdcSpecialParameters";

/**
 * ndcQueryParameters
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface NdcQueryParameters {
    /** ndcMarker */
    ndcMarker?: NdcMarker;
    /** ndcSpecialParameters[] */
    ndcSpecialParameters?: Array<NdcSpecialParameters>;
}
