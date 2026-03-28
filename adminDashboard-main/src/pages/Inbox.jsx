import React ,{useState,useEffect}from 'react'
import {Card,Box, Typography } from '@mui/material'
import InboxBar from '../component/InboxBar'
import Messagebox from '../component/Messagebox'
import { fetchInboxData } from '../api/apiService'
import { useQuery } from '@tanstack/react-query';


const Inbox = () => {
  const [inboxdetail,setinboxdetail]=useState([]);
  const [totalmess] = useState(1);
  const [starred] = useState(2);
  const [bin] = useState(1);
  const [draft] = useState(1);
  const [spam] = useState(1);
  const [important] = useState(1);
  const [sent] = useState(1);
  const [inboxtabledata, setinboxtabledata] = useState(inboxdetail);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['inboxData'],
    queryFn: fetchInboxData,
    cacheTime:2000,
    staleTime:1000,
    refetchOnWindowFocus: true,
  refetchInterval: 3000,
  refetchIntervalInBackground: true
  });
  useEffect(()=>{
    if(data)
      setinboxdetail(data);
  },[data])

  useEffect(() => {
    if (isError) {
      alert(error?.response?.data || 'Failed to fetch inbox data');
    }
  }, [isError, error]);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  return (
    <Card sx={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-around' }}>
      <Box sx={{ height: '97%', width: '97%', display: 'flex', flexDirection: 'column' }}>
        <Typography sx={{ fontSize: { lg: '22px' },textAlign:'start',py:'10px',ml:'20px' }}>Inbox</Typography>
        <Box sx={{ height: '100%', width: '100%', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around',mt:'5px' }}>
          <Card sx={{ height: '99%', width: '20%' }}>
            <InboxBar
              bin={bin}
              starred={starred}
              totalmess={totalmess}
              draft={draft}
              spam={spam}
              important={important}
              sent={sent}
              inboxdetail={inboxdetail}
              inboxtabledata={inboxtabledata}
              setinboxtabledata={setinboxtabledata}
            />
          </Card>
          <Card sx={{ height: '99%', width: '75%' }}>
            <Messagebox
              inboxtabledata={inboxtabledata}
              setinboxtabledata={setinboxtabledata}
              inboxdetail={inboxdetail}
              setinboxdetail={setinboxdetail}
            />
          </Card>
        </Box>
      </Box>
    </Card>
  );
};

export default Inbox
