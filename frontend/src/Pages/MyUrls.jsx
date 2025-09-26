import React, { useEffect, useState } from 'react'
import Service from '../utils/http';
import { Anchor, Button, Modal, Table, Text, TextInput } from '@mantine/core';
import { IconEdit, IconTrash } from '@tabler/icons-react';


const MyUrls = () => {
    const [data, setData] = useState([]);
    const [shortUrlData,setShortUrlData] = useState(null);
    const [selectedUrl, setSelectedUrl] = useState();
    const [open, setOpen]= useState();
    const [updatedTitle, setUpdatedTitle] = useState(null)
    const [updatedURL, setUpdatedURL] = useState(null)
    const service = new Service();
    const getData = async () =>
    {
        try{
            const response = await service.get("user/my/urls")
            console.log(response);
            setData(response.data);
        }
        catch(err)
        {
            console.log(err);
        }
    }
    useEffect(() =>
    {
        getData();
    }, [])

    const updateURL = async () => {
        try {
            const response = await service.patch(`s/${selectedUrl.shortCode}`, {
                title: updatedTitle,
                // originalUrl: updatedURL
            })
            console.log(response)
        }catch(error){
            console.log(error)
        }
    }



  return (
    <div>
        <Modal opened={open} onClose={()=> setOpen(false)} title="Edit url" centered>
            <TextInput label="Original Url" placeholder='enter the original url' value={selectedUrl ? selectedUrl.originalUrl : ''}
            onChange={(e) => {
                setUpdatedURL(e.target.value)
            }}></TextInput>
            <TextInput label="title" placeholder='title' value={selectedUrl ? selectedUrl.title : ''} 
            onChange={(e) => {
                setUpdatedTitle(e.target.value)
            }} mt='md'></TextInput>
            <Button fullWidth mt="md" onClick={updateURL}>Update the url</Button>
        </Modal>
        <Table>
            <Table.Thead>
                <Table.Tr>
                    <Table.Th>Title</Table.Th>
                    <Table.Th>Original URL</Table.Th>
                    <Table.Th>Short Code</Table.Th>
                    <Table.Th>Click Count</Table.Th>
                    <Table.Th>User Id</Table.Th>
                     <Table.Th>Actions</Table.Th>
                </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
                { data && data.map((d) =>
                (
                    <Table.Tr key={d._id}>
                        <Table.Td>
                            <Text>{d?.title || "NA"}</Text>
                        </Table.Td>
                         <Table.Td>
                            <Anchor href={d?.originalUrl} target='blank'>
                            {d?.originalUrl}</Anchor>
                        </Table.Td>
                        <Table.Td>
                            <Anchor href={`${service.getBaseURL()}/api/s/${d?.shortCode}`} target='blank'>
                            {d?.shortCode}</Anchor>
                        </Table.Td>
                        <Table.Td>
                            <Text>{d?.clickCount}</Text>
                        </Table.Td>
                        <Table.Td>
                            <Text>{d?.userId}</Text>
                        </Table.Td>
                        <Table.Td>
                            <Button variant='subtle' mx={10} onClick={() => {setOpen(true); setSelectedUrl(d)}}><IconEdit/></Button>
                            <Button variant='subtle' color='red'><IconTrash/></Button>
                        </Table.Td>
                    </Table.Tr>
                ))}
            </Table.Tbody>
        </Table>
    </div>
  )
}

export default MyUrls