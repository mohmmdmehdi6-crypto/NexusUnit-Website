import { Formik, Form, Field, ErrorMessage } from "formik";
import { useEffect, useState } from "react";
import * as Yup from "yup";
import { getUserProfileInfo } from "../../../core/Interceptor/Services/DashboardServices/get";
import { addComment } from "../../../core/Interceptor/Services/BlogDetailsServices/post";

const CommentForm = ({ NewsId }) => {
  const validationSchema = Yup.object({
    title: Yup.string().required("عنوان الزامی است"),
    describe: Yup.string().required("متن کامنت الزامی است"),
  });
  console.log("data", NewsId);

  const initialValues = {
    title: "",
    describe: "",
  };
  const [isLoading, setIsLoading] = useState(false);
  const [userInfo, setUserInfo] = useState([]);
  const fetchUserInfo = async () => {
    setIsLoading(true);
    try {
      const response = await getUserProfileInfo();
      setUserInfo(response.data);
      console.log("دیتا:", response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchUserInfo();
  }, []);

  return (
 
  );
};

export default CommentForm;
