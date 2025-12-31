import APIService from "../services/api.service";

export const manageAPICall = async (
  apiurl: string,
  method: string,
  data: object,
  callback?: any,
): Promise<any> => {
  let response: any;

  if (method === "GET") {
    response = await APIService.getData(apiurl, data);
  } else if (method === "POST") {
    response = await APIService.submitData(apiurl, data);
  } else if (method === "PATCH") {
    response = await APIService.submitPatchData(apiurl, data);
  } else if (method === "DELETE") {
    response = await APIService.deleteData(apiurl, data);
  } else if (method === "POSTFORMDATA") {
    response = await APIService.submitFormData(apiurl, data);
  }

  if (response) {
    if (callback) {
      callback(response.status, response);
    } else {
      return response;
    }
  }
};
