import axios, { Axios } from 'axios'
import type { BiopsySearchParams, SlideSearchParams } from '../type/types'

const PREFIX = '/api/biopsy';

export const getBiopsyList = (
    offset:number,
    limitPage:number,
    searchParams:BiopsySearchParams
) => {
    console.log(searchParams);
    const response = axios.get('http://localhost:13612/api/biospy', {
    params: {
        offset,
        limitPage,
        ptNo: searchParams.ptNo,
        patNm: searchParams.patNm,
        region: searchParams.region,
        rcrpDt: searchParams.acptStat
        }
    });

    return response;
}

export const getSlideList = (
    searchParams:SlideSearchParams
) => {

    const response = axios.get('http://localhost:13612/api/slide',{
        params: {
            ptNo: searchParams.ptNo,
            patNm: searchParams.patNm,
            region: searchParams.region,
            slidBrcdCont: searchParams.slidBrcdCont

        }
    })
    return response;

}