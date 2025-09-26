import { useEffect, useState } from "react";
import Service from "../utils/http";
import { Avatar, Flex, Group, Stack, Text } from "@mantine/core";
// import { IconAt, IconPhoneCall } from "@tabler/icons-react";

const Profile = () => {

    const [data, setData] = useState(null);

    const service = new Service();

    const getData = async () => {
        const response = await service.get('user/me');
        console.log(response);
        setData(response.data);
    }

    useEffect(() => {
        getData();
    }, []);

return (
    <div style={{ display: "flex", justifyContent: "center", margin: "20px"}}>
      <Stack>
        <Avatar style={{display:"flex", justifyContent:"center", marginLeft:"10px"}}
          src={data?.avatar || "https://lh3.googleusercontent.com/a/ACg8ocKKFIIVE9eZ6jz88djnQ1XQ7cd6tvFIZ0xlg48-pnhgAiUANoKe=s96-c"}
          size={94}
          radius="md"
        />
        <div>
          <Text fz="xs" tt="uppercase" fw={700} >
            {data?.name}
          </Text>

          {/* <Text fz="lg" fw={500}  >
            {data?._id}
          </Text> */}

          <Group wrap="nowrap" gap={10} mt={3}>
            <Text fz="xs" >
              {data?.email}
            </Text>
          </Group>

          <Group wrap="nowrap" gap={10} mt={5}>
            <Text fz="xs" >
              {data?.createdAt}
            </Text>
          </Group>
        </div>
      </Stack>
    </div>
  );
}

export default Profile;



