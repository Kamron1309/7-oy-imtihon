
import React, { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Card,
  Form,
  Input,
  Typography,
  Upload,
  message,
} from "antd";
import { CameraOutlined, LockOutlined, SaveOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  avatar?: string;
  createdAt?: string;
}

const ProfilePage: React.FC = () => {
  const [form] = Form.useForm();
  const [avatar, setAvatar] = useState<string | undefined>();

  useEffect(() => {
    const savedUser = localStorage.getItem("userProfile");

    if (savedUser) {
      const user = JSON.parse(savedUser);
      form.setFieldsValue(user);
      setAvatar(user.avatar);
    } else {
      const mockUser = {
        firstName: "Otabek",
        lastName: "Makhamatov",
        email: "otabek@example.com",
        role: "Admin",
        createdAt: new Date().toISOString(),
      };
      form.setFieldsValue(mockUser);
    }
  }, [form]);

  const handleAvatarUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setAvatar(reader.result as string);
    };
    reader.readAsDataURL(file);
    return false;
  };

  const onFinish = (values: UserProfile) => {
    const data = {
      ...values,
      avatar,
      createdAt: values.createdAt || new Date().toISOString(),
    };
    localStorage.setItem("userProfile", JSON.stringify(data));
    message.success("Profil muvaffaqiyatli saqlandi");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        padding: 32,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <Card style={{ width: 500 }} bordered={false}>
        {/* Avatar section */}
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <Avatar size={100} src={avatar}>
            {!avatar && form.getFieldValue("firstName")?.[0]}
          </Avatar>

          <Upload
            showUploadList={false}
            beforeUpload={handleAvatarUpload}
            accept="image/*"
          >
            <Button
              icon={<CameraOutlined />}
              style={{ marginTop: 12 }}
            >
              Rasmni o‘zgartirish
            </Button>
          </Upload>
        </div>

        <Title level={4} style={{ textAlign: "center" }}>
          Profil maʼlumotlari
        </Title>
        <Text
          type="secondary"
          style={{ display: "block", textAlign: "center", marginBottom: 24 }}
        >
          Shaxsiy maʼlumotlaringizni tahrirlang
        </Text>

        {/* Form */}
        <Form
          layout="vertical"
          form={form}
          onFinish={onFinish}
        >
          <Form.Item
            label="Ism"
            name="firstName"
            rules={[{ required: true, message: "Ism kiriting" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Familiya"
            name="lastName"
            rules={[{ required: true, message: "Familiya kiriting" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label="Email" name="email">
            <Input disabled />
          </Form.Item>

          <Form.Item label="Rol" name="role">
            <Input disabled />
          </Form.Item>

          <Form.Item style={{ marginTop: 24 }}>
            <Button
              type="primary"
              htmlType="submit"
              icon={<SaveOutlined />}
              block
            >
              Saqlash
            </Button>
          </Form.Item>

          <Button
            icon={<LockOutlined />}
            block
            onClick={() => message.info("Parolni o‘zgartirish")}
          >
            Parolni o‘zgartirish
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default ProfilePage;
