import { getSP } from "../pnpjsConfig";
import { SPFI } from "@pnp/sp";
import "@pnp/sp/webs";
/* eslint-disable  @typescript-eslint/no-explicit-any */
export async function getFieldsDataList(fields: string, listName: string, query: string):Promise<any> {
    const sp: SPFI = getSP();
    const dataResult = {
      success: false,
      errorMessage: '',
      data: []
    };
    try {
      const result: [] = await sp.web.lists.getByTitle(`${listName}`).items.select(fields).filter(`${query}`)();      
      if (result.length > 0) {
        dataResult.success = true;
        dataResult.errorMessage = '';
        dataResult.data = result;
      }
      else {
        dataResult.success = false;
        dataResult.errorMessage = 'No se encontraron resultados';
        dataResult.data = [];
      }
      return dataResult;
    } catch (err) {
      dataResult.success = true;
      dataResult.errorMessage = err;
      dataResult.data = [];
      return dataResult;
    }
  }
  /* eslint-disable  @typescript-eslint/no-explicit-any */
  export const getDataExpandList = async(listName:string,select:string,expand:string,filter:string,numberFields:string):Promise<any> => {
    const sp: SPFI = getSP();
    const dataResult = {
        success:false,
        errorMessage:'',
        data:[]
    };
    
    //console.log(`${listName}'select: '${select}' expand '${expand}' filter ' ${filter}`);
    let result:[];
    try{
        if(expand===''){
            if(numberFields!==''){
                result= await sp.web.lists.getByTitle(`${listName}`).items.select(`${select}`).top(parseInt(numberFields)).filter(`${filter}`).orderBy("Id", false)();
            }else{
                result= await sp.web.lists.getByTitle(`${listName}`).items.select(`${select}`).filter(`${filter}`).orderBy("Id", false)();
            }
        }else
        {
            if(numberFields!==''){
                result= await sp.web.lists.getByTitle(`${listName}`).items.select(`${select}`).top(parseInt(numberFields)).expand(`${expand}`).filter(`${filter}`).orderBy("Id", true)();
            }else{            
                result= await sp.web.lists.getByTitle(`${listName}`).items.select(`${select}`).expand(`${expand}`).filter(`${filter}`).orderBy("Id", true)();
            }
        }
        if (result.length>0){
            dataResult.success=true;
            dataResult.errorMessage='';
            dataResult.data=result;            
        }
        else{
            dataResult.success=false;
            dataResult.errorMessage='No se encontraron resultados';
            dataResult.data=[];
        }
        return dataResult;
    }catch(err){
        dataResult.success=false;
        dataResult.errorMessage=err;
        dataResult.data=[];
        return dataResult;
    }
};
