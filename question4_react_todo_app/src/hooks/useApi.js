import { useCallback, useEffect, useState } from 'react';

const useApi = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (fetchUrl = url, fetchOptions = options) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(fetchUrl, {
        ...fetchOptions,
        headers: {
          'Content-Type': 'application/json',
          ...fetchOptions.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  const postData = useCallback(async (postData, postUrl = url, postOptions = options) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(postUrl, {
        method: 'POST',
        ...postOptions,
        headers: {
          'Content-Type': 'application/json',
          ...postOptions.headers,
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  const putData = useCallback(async (putData, putUrl = url, putOptions = options) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(putUrl, {
        method: 'PUT',
        ...putOptions,
        headers: {
          'Content-Type': 'application/json',
          ...putOptions.headers,
        },
        body: JSON.stringify(putData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  const deleteData = useCallback(async (deleteUrl = url, deleteOptions = options) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(deleteUrl, {
        method: 'DELETE',
        ...deleteOptions,
        headers: {
          'Content-Type': 'application/json',
          ...deleteOptions.headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  const reset = useCallback(() => {
    setData(null);
    setLoading(false);
    setError(null);
  }, []);

  useEffect(() => {
    if (options.autoFetch !== false) {
      fetchData();
    }
  }, [fetchData, options.autoFetch]);

  return {
    data,
    loading,
    error,
    fetchData,
    postData,
    putData,
    deleteData,
    reset,
  };
};

export default useApi; 