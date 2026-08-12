import { RfiscDefinedType } from "./RfiscDefinedType";

/** AdditionalServicesInfo */
export interface AdditionalServicesInfo {
    /** xs:string|pattern */
    Group?: string;
    /** xs:string|pattern */
    SubGroup?: string;
    /** RFISC_DefinedType */
    RFISC_DefinedType?: RfiscDefinedType;
    /** xs:string|pattern */
    ServiceType?: string;
}
